import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  doc,
  setDoc,
  deleteDoc,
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

const ADMIN_EMAIL = "maznanzih529@gmail.com";
const APP_VERSION_KEY = "madar_whats_new_v4_dismissed";
const SUPPORT_COOLDOWN_MS = 180000;

// ==================== تصنيفات أيقونات المدن، الْأَحْداث، والقادة والجيوش ====================
const PIN_CATEGORIES = {
  cities: [
    { id: "capital", label: "مدينة كبرى", svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/></svg>` },
    { id: "village", label: "قرية", svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 10l9-7 9 7v11H3z"/></svg>` },
    { id: "port", label: "ميناء", svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="5" r="3"/><line x1="12" y1="8" x2="12" y2="21"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/></svg>` },
    { id: "camp", label: "مخيم عسكري", svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 3 2 21 22 21"/><line x1="12" y1="3" x2="12" y2="21"/></svg>` },
    { id: "trade", label: "مدينة تجارية", svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 10h6M9 14h6"/></svg>` },
    { id: "fortress", label: "قلعة وحصن", svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 21V8h3v3h3V8h4v3h3V8h3v13z"/></svg>` }
  ],
  events: [
    { id: "battle", label: "معركة", svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" y1="19" x2="19" y2="13"/><polyline points="9.5 17.5 21 6 21 3 18 3 6.5 14.5"/></svg>` },
    { id: "alliance", label: "تحالف", svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/></svg>` },
    { id: "marriage", label: "زواج سياسي", svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/></svg>` },
    { id: "coronation", label: "تتويج", svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="2 19 5 7 12 13 19 7 22 19"/></svg>` },
    { id: "disaster", label: "كارثة / سقوط", svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>` }
  ],
  armies: [
    { id: "commander", label: "قائد جيش", svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>` },
    { id: "encampment", label: "موقع تخييم", svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 20L12 4l8 16H4z"/></svg>` },
    { id: "march", label: "تحرك عسكري", svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>` }
  ]
};

// ==================== الحالة العامة للتطبيق ====================
const state = {
  currentUser: JSON.parse(localStorage.getItem("madar_user") || "null"),
  theme: localStorage.getItem("madar_theme") || "light",
  authMode: "login",
  activeFeed: "top-books",
  sortBy: "newest",
  activeLibraryTab: "books",
  creatorType: "book",
  editingWorkId: null,
  selectedBookMapId: "",
  imagePickerTarget: "avatar",
  activeCommentWorkId: null,
  humanVerified: false,
  navHistory: ["home"],
  followingEmails: JSON.parse(localStorage.getItem("madar_following") || "[]"),
  reader: {
    bookId: null,
    pageIndex: 0,
    fontSize: 18,
    sepia: false,
    activeWorldTab: "characters"
  },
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
    selectedSubtype: "capital",
    editingPinIndex: null,
    pins: []
  },
  works: JSON.parse(localStorage.getItem("madar_works_clean") || "[]"),
  reservedUsernames: JSON.parse(localStorage.getItem("madar_usernames") || '["admin", "madar"]')
};

// ==================== ١. التهيئة عند تحميل الصفحة ====================
window.addEventListener("DOMContentLoaded", async () => {
  applyTheme(state.theme);
  runIntroSequence();
  startLogoBrushCycle();
  syncAuthUI();
  renderIconsGuide();
  renderFaqList();
  initMapStudioCanvas();
  checkSupportCooldown();
  await syncWorksFromFirebase();
  renderHomeFeed();
  renderArticlesFeed();
  checkAndShowResumeBanner();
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

// ==================== ٣. الذاكرة الذكية "رجّعني" (٣٠ ثانية بدون تعارض) ====================
function saveResumeActivity(activityObj) {
  // فصل تام بين حالة القراءة وحالة الكتابة لمنع أي تداخل
  localStorage.setItem("madar_last_activity", JSON.stringify({
    ...activityObj,
    timestamp: Date.now()
  }));
}

function checkAndShowResumeBanner() {
  const raw = localStorage.getItem("madar_last_activity");
  if (!raw) return;
  const activity = JSON.parse(raw);

  // التحقق من صلاحية الهدف قبل عرض الشريط
  if (activity.type === "reading") {
    const book = state.works.find((w) => w.id === activity.bookId);
    if (!book) return;
    document.getElementById("resume-banner-desc").textContent =
      `كنت تقرأ «${book.title}» — الصفحة ${activity.pageIndex + 1}`;
  } else if (activity.type === "drafting") {
    if (!activity.title && !activity.content) return;
    document.getElementById("resume-banner-desc").textContent =
      `لديك مسودة غير منشورة (${activity.creatorType === "book" ? "كتاب" : "مقال"}): «${activity.title || "بدون عنوان"}»`;
  } else {
    return;
  }

  const banner = document.getElementById("resume-session-banner");
  const fill = document.getElementById("resume-timer-fill");
  banner.classList.remove("hidden");

  let elapsed = 0;
  const interval = setInterval(() => {
    elapsed += 1;
    const pct = Math.max(0, 100 - (elapsed / 30) * 100);
    fill.style.width = `${pct}%`;
    if (elapsed >= 30) {
      clearInterval(interval);
      dismissResumeBanner();
    }
  }, 1000);
}

window.executeResumeSession = function () {
  const raw = localStorage.getItem("madar_last_activity");
  dismissResumeBanner();
  if (!raw) return;
  const activity = JSON.parse(raw);

  if (activity.type === "reading") {
    openBookReader(activity.bookId, activity.pageIndex || 0);
  } else if (activity.type === "drafting") {
    openCreator(activity.creatorType || "book", true);
  }
};

window.dismissResumeBanner = function () {
  document.getElementById("resume-session-banner").classList.add("hidden");
};

// الحفظ التلقائي للمسودات كل ١٠ ثوانٍ أثناء الكتابة
setInterval(() => {
  const creatorModal = document.getElementById("modal-creator");
  if (creatorModal && !creatorModal.classList.contains("hidden") && !state.editingWorkId) {
    autoSaveDraft(true);
  }
}, 10000);

window.autoSaveDraft = function (silent = false) {
  if (state.editingWorkId) return;
  const title = document.getElementById("creator-title").value;
  const content = document.getElementById("creator-content").value;
  if (!title.trim() && !content.trim()) return;

  const draft = {
    creatorType: state.creatorType,
    title,
    content,
    mapId: state.selectedBookMapId,
    chapterLocation: document.getElementById("creator-chapter-location").value
  };
  localStorage.setItem("madar_saved_draft", JSON.stringify(draft));
  saveResumeActivity({ type: "drafting", ...draft });
  if (silent) {
    document.getElementById("autosave-status-text").textContent = "تم حفظ المسودة تلقائياً للتو.";
  }
};

// ==================== ٤. حركة الفرشاة على الشعار العلوي كل دقيقتين ====================
function startLogoBrushCycle() {
  const triggerBrush = () => {
    const stage = document.getElementById("logo-brush-stage");
    const word = document.getElementById("brand-word-book");
    if (!stage || !word) return;

    stage.classList.add("animating");
    word.classList.add("erasing");
    setTimeout(() => word.classList.remove("erasing"), 1100);
    setTimeout(() => stage.classList.remove("animating"), 2300);
  };
  setInterval(triggerBrush, 120000);
}

// ==================== ٥. تبديل الوضع النهاري والليلي ====================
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

// ==================== ٦. التنقل مع انيميشن وسجل رجوع شامل ====================
window.navigateTo = function (viewName, isBackAction = false) {
  const currentView = state.navHistory[state.navHistory.length - 1];
  if (!isBackAction && currentView !== viewName) {
    state.navHistory.push(viewName);
  }

  document.querySelectorAll(".page-section").forEach((sec) => {
    sec.classList.add("hidden");
    sec.classList.remove("page-back-anim");
  });

  document.querySelectorAll(".nav-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.nav === viewName);
  });

  const targetEl = document.getElementById(`view-${viewName}`);
  if (targetEl) {
    if (isBackAction) targetEl.classList.add("page-back-anim");
    targetEl.classList.remove("hidden");
  }

  if (viewName === "library") renderLibraryView();
  if (viewName === "admin") loadAdminMessages();
  closeAllPopovers();
  window.scrollTo({ top: 0, behavior: "smooth" });
};

window.goBack = function () {
  if (state.navHistory.length > 1) {
    state.navHistory.pop();
    const previousView = state.navHistory[state.navHistory.length - 1];
    navigateTo(previousView, true);
  } else {
    navigateTo("home", true);
  }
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
  document.querySelectorAll(".custom-select-menu").forEach((el) => el.classList.add("hidden"));
}

window.closeModal = function (id) {
  document.getElementById(id).classList.add("hidden");
};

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

function requireAuth(actionMessage) {
  if (state.currentUser) return true;
  showToast(actionMessage || "يجب تسجيل الدخول أولاً للقيام بهذا الإجراء.");
  openAuthModal("login");
  return false;
}

// ==================== ٧. نظام الخبرة (XP)، الحسابات، والمتابعة ====================
function awardUserXP(points) {
  if (!state.currentUser) return;
  state.currentUser.xp = (state.currentUser.xp || 0) + points;
  localStorage.setItem("madar_user", JSON.stringify(state.currentUser));
  syncAuthUI();
}

function getLevelInfo(xp = 0) {
  const level = Math.floor(xp / 100) + 1;
  const currentLevelXp = xp % 100;
  return { level, currentLevelXp };
}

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

window.generateUsernameSuggestions = function (email) {
  if (state.authMode !== "register" || !email.includes("@")) return;
  const base = email.split("@")[0].replace(/[^a-zA-Z0-9_\u0600-\u06FF]/g, "");
  if (base.length < 2) return;

  const paddedBase = base.length < 4 ? `${base}_mdr` : base;
  const candidates = [paddedBase, `${paddedBase}_كاتب`, `${paddedBase}_26`, `عالم_${paddedBase}`];

  document.getElementById("username-suggestions-list").innerHTML = candidates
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
      xp: 20,
      avatar: getDefaultAvatar(username),
      banner: ""
    };
  } else {
    const fallbackName = email === ADMIN_EMAIL ? "مازن" : email.split("@")[0];
    state.currentUser = {
      email,
      username: fallbackName,
      bio: "",
      xp: 20,
      avatar: getDefaultAvatar(fallbackName),
      banner: ""
    };
  }

  localStorage.setItem("madar_user", JSON.stringify(state.currentUser));
  syncAuthUI();
  closeModal("modal-auth");
  renderHomeFeed();
  renderArticlesFeed();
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

    const { level, currentLevelXp } = getLevelInfo(state.currentUser.xp || 0);
    const pill = document.getElementById("user-xp-pill");
    if (pill) pill.textContent = `المستوى ${level} • ${state.currentUser.xp || 0} نقطة خبرة`;
    const profLvl = document.getElementById("profile-level-label");
    if (profLvl) {
      profLvl.textContent = `المستوى ${level}`;
      document.getElementById("profile-xp-label").textContent = `${currentLevelXp} / 100 نقطة خبرة`;
      document.getElementById("profile-xp-fill").style.width = `${Math.max(8, currentLevelXp)}%`;
    }
  } else {
    loginBtn.classList.remove("hidden");
    avatarBtn.classList.add("hidden");
    adminBtn.classList.add("hidden");
  }
}

window.openProfileModal = function () {
  if (!state.currentUser) return;
  syncAuthUI();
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

window.toggleFollowAuthor = function (authorEmail, authorName) {
  if (!requireAuth("يجب تسجيل الدخول لمتابعة الكُتّاب.")) return;
  if (authorEmail === state.currentUser.email) {
    showToast("لا يمكنك متابعة حسابك الشخصي.");
    return;
  }
  const idx = state.followingEmails.indexOf(authorEmail);
  if (idx > -1) {
    state.followingEmails.splice(idx, 1);
    showToast(`تم إلغاء متابعة ${authorName}`);
  } else {
    state.followingEmails.push(authorEmail);
    awardUserXP(5);
    showToast(`أصبحت تتابع ${authorName}`);
  }
  localStorage.setItem("madar_following", JSON.stringify(state.followingEmails));
  renderHomeFeed();
  renderArticlesFeed();
};

window.openCustomImagePicker = function (target) {
  state.imagePickerTarget = target;
  const presets = ["#12453b", "#1e3a5f", "#4a2c2a", "#2d3a3a"].map((color) => {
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

// ==================== ٨. المزامنة السحابية مع Firebase ====================
async function syncWorksFromFirebase() {
  try {
    const q = query(collection(db, "madar_works"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    if (!snap.empty) {
      const cloudWorks = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      state.works = cloudWorks;
      localStorage.setItem("madar_works_clean", JSON.stringify(state.works));
    }
  } catch (err) {
    // في حال عدم الاتصال يعتمد على النسخة المحفوظة محلياً
  }
}

async function persistWorkToFirebase(workObj) {
  localStorage.setItem("madar_works_clean", JSON.stringify(state.works));
  try {
    await setDoc(doc(db, "madar_works", workObj.id), {
      ...workObj,
      createdAt: serverTimestamp()
    });
  } catch (err) {
    // صامت في حال العمل بدون شبكة
  }
}

// ==================== ٩. عرض البطاقات، التبليغ، التعليقات، والإدارة ====================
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

function renderWorkCardHTML(item, showOwnerControls = false) {
  const typeLabels = { book: "كتاب تفاعلي", article: "مقال", map: "خريطة" };
  const isFollowing = state.followingEmails.includes(item.authorEmail);
  const pagesCount = Array.isArray(item.pages) ? item.pages.length : 1;

  return `
    <article class="work-card">
      <div>
        <div class="work-card-top-row">
          <span class="work-card-badge">${typeLabels[item.type] || "عمل"} ${item.type === "book" ? `• ${pagesCount} صفحات` : ""}</span>
          <button type="button" class="report-flag-btn" onclick="reportWorkToAdmin('${item.id}', '${item.title}')" title="إبلاغ الإدارة">إبلاغ</button>
        </div>
        <h3 class="work-card-title" onclick="${item.type === "book" ? `openBookReader('${item.id}', 0)` : ""}">${item.title}</h3>
        <p class="work-card-excerpt">${item.excerpt}</p>

        <div class="work-card-actions-bar">
          ${item.type === "book" ? `<button type="button" class="primary-emerald-btn compact-btn" onclick="openBookReader('${item.id}', 0)">قراءة الكتاب</button>` : ""}
          ${showOwnerControls ? `
            <button type="button" class="secondary-outline-btn compact-btn" onclick="editOwnedWork('${item.id}')">تعديل</button>
            <button type="button" class="danger-outline-btn compact-btn" onclick="deleteOwnedWork('${item.id}')">حذف</button>
          ` : ""}
        </div>
      </div>

      <div class="work-card-footer">
        <div class="social-actions-pair">
          <span class="author-chip">${item.author}</span>
          ${item.authorEmail ? `<button type="button" class="social-action-btn ${isFollowing ? "liked" : ""}" onclick="toggleFollowAuthor('${item.authorEmail}', '${item.author}')">${isFollowing ? "متابَع" : "متابعة"}</button>` : ""}
        </div>
        <div class="social-actions-pair">
          <button type="button" class="social-action-btn ${item.likedByMe ? "liked" : ""}" onclick="toggleWorkLike('${item.id}')" title="إعجاب">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="${item.likedByMe ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <span>${item.likes}</span>
          </button>
          <button type="button" class="social-action-btn" onclick="openCommentsModal('${item.id}')" title="التعليقات">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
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
    const authorsMap = new Map();
    state.works.forEach((w) => {
      if (w.authorEmail && !authorsMap.has(w.authorEmail)) {
        authorsMap.set(w.authorEmail, { name: w.author, email: w.authorEmail, worksCount: 0 });
      }
      if (w.authorEmail) authorsMap.get(w.authorEmail).worksCount += 1;
    });
    const creators = Array.from(authorsMap.values());
    grid.innerHTML = creators.length
      ? creators.map((c) => `
          <article class="work-card">
            <span class="work-card-badge">كاتب وباني عوالم</span>
            <h3 class="work-card-title">${c.name}</h3>
            <p class="work-card-excerpt">عدد الأعمال المنشورة: ${c.worksCount}</p>
            <div class="work-card-footer">
              <button type="button" class="primary-emerald-btn compact-btn" onclick="toggleFollowAuthor('${c.email}', '${c.name}')">
                ${state.followingEmails.includes(c.email) ? "متابَع" : "متابعة الكاتب"}
              </button>
            </div>
          </article>
        `).join("")
      : `<div class="empty-state-card"><p class="section-sub">لا توجد حسابات منشورة بعد. كن أول كاتب ينضم وينشر أعماله!</p></div>`;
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
  grid.innerHTML = items.length
    ? items.map((item) => renderWorkCardHTML(item, false)).join("")
    : `<div class="empty-state-card"><p class="section-sub">لا توجد أعمال منشورة في هذا القسم حالياً.</p></div>`;
}

function renderArticlesFeed() {
  const articles = state.works.filter((w) => w.type === "article");
  document.getElementById("articles-feed-grid").innerHTML = articles.length
    ? articles.map((item) => renderWorkCardHTML(item, false)).join("")
    : `<div class="empty-state-card"><p class="section-sub">لا توجد مقالات منشورة حالياً.</p></div>`;
}

window.handleGlobalSearch = function (q) {
  renderHomeFeed(q.trim());
};

window.toggleWorkLike = async function (id) {
  if (!requireAuth("يجب تسجيل الدخول للإعجاب بالأعمال.")) return;
  const item = state.works.find((w) => w.id === id);
  if (!item) return;
  item.likedByMe = !item.likedByMe;
  item.likes += item.likedByMe ? 1 : -1;
  if (item.likedByMe) awardUserXP(5);
  await persistWorkToFirebase(item);
  renderHomeFeed();
  renderArticlesFeed();
};

window.reportWorkToAdmin = async function (workId, workTitle) {
  if (!requireAuth("يجب تسجيل الدخول لإرسال بلاغ للإدارة.")) return;
  try {
    await addDoc(collection(db, "support_messages"), {
      name: state.currentUser.username,
      email: state.currentUser.email,
      subject: `بلاغ محتوى: ${workTitle}`,
      message: `تم الإبلاغ عن العمل رقم (${workId}) بعنوان "${workTitle}" للمراجعة الإدارية.`,
      createdAt: serverTimestamp()
    });
    showToast("تم إرسال البلاغ مباشرة إلى لوحة إدارة المنصة.");
  } catch (err) {
    showToast("تعذر إرسال البلاغ حالياً.");
  }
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
    box.innerHTML = `<p class="section-sub">لا توجد تعليقات بعد.</p>`;
    return;
  }
  box.innerHTML = item.comments
    .map((c) => `<div class="disclaimer-callout"><strong>${c.author}:</strong> ${c.text}</div>`)
    .join("");
}

window.submitNewComment = async function () {
  if (!requireAuth("يجب تسجيل الدخول لإضافة تعليق.")) return;
  const input = document.getElementById("new-comment-input");
  const text = input.value.trim();
  if (!text) return;
  const item = state.works.find((w) => w.id === state.activeCommentWorkId);
  if (!item) return;
  item.comments.push({ author: state.currentUser.username, text });
  input.value = "";
  awardUserXP(5);
  await persistWorkToFirebase(item);
  renderCommentsThread(item);
  renderHomeFeed();
  renderArticlesFeed();
};

// ==================== ١٠. قارئ الكتب التفاعلي ومعلومات العالم (موسوعة العالم ومنع الحرق) ====================
window.openBookReader = function (bookId, startPage = 0) {
  const book = state.works.find((w) => w.id === bookId);
  if (!book) return;

  if (!Array.isArray(book.pages) || !book.pages.length) {
    book.pages = [{ text: book.excerpt, location: book.chapterLocation || "" }];
  }
  if (!book.worldInfo) {
    book.worldInfo = {
      spoilerMode: "open", // open | after_finish | locked
      characters: [],
      cities: [],
      events: [],
      lore: []
    };
  }

  state.reader.bookId = bookId;
  state.reader.pageIndex = Math.min(startPage, book.pages.length - 1);

  document.getElementById("reader-book-title").textContent = book.title;
  document.getElementById("reader-author-badge").textContent = `بواسطة: ${book.author}`;

  const isOwner = state.currentUser && state.currentUser.email === book.authorEmail;
  document.getElementById("btn-reader-add-page").classList.toggle("hidden", !isOwner);

  renderCurrentReaderPage();
  navigateTo("book-reader");
};

function renderCurrentReaderPage() {
  const book = state.works.find((w) => w.id === state.reader.bookId);
  if (!book) return;
  const total = book.pages.length;
  const idx = state.reader.pageIndex;
  const currentPage = book.pages[idx];

  document.getElementById("reader-page-body").textContent = currentPage.text;
  document.getElementById("reader-page-indicator").textContent = `الصفحة ${idx + 1} من ${total}`;
  const percent = Math.round(((idx + 1) / total) * 100);
  document.getElementById("reader-percent-indicator").textContent = `${percent}%`;
  document.getElementById("reader-progress-fill").style.width = `${percent}%`;

  document.getElementById("btn-prev-page").disabled = idx === 0;
  document.getElementById("btn-next-page").disabled = idx >= total - 1;

  const locBtn = document.getElementById("btn-reader-pin-loc");
  if (currentPage.location) {
    locBtn.classList.remove("hidden");
    locBtn.textContent = `موقع الأحداث: ${currentPage.location}`;
  } else {
    locBtn.classList.add("hidden");
  }

  // حفظ تقدم القراءة في نظام الذاكرة الذكية "رجّعني"
  saveResumeActivity({ type: "reading", bookId: book.id, pageIndex: idx });
}

window.changeReaderPage = function (step) {
  const book = state.works.find((w) => w.id === state.reader.bookId);
  if (!book) return;
  const next = state.reader.pageIndex + step;
  if (next >= 0 && next < book.pages.length) {
    state.reader.pageIndex = next;
    renderCurrentReaderPage();
  }
};

window.changeReaderFontSize = function (delta) {
  state.reader.fontSize = Math.min(30, Math.max(14, state.reader.fontSize + delta));
  document.getElementById("reader-page-body").style.fontSize = `${state.reader.fontSize}px`;
  document.getElementById("reader-font-label").textContent = `${state.reader.fontSize}px`;
};

window.toggleSepiaReader = function () {
  state.reader.sepia = !state.reader.sepia;
  document.getElementById("reader-paper-card").classList.toggle("sepia-mode", state.reader.sepia);
  document.getElementById("btn-sepia-mode").classList.toggle("active", state.reader.sepia);
};

window.viewChapterMapLocation = function () {
  const book = state.works.find((w) => w.id === state.reader.bookId);
  if (!book) return;
  const loc = book.pages[state.reader.pageIndex].location;
  showToast(`تقع أحداث هذه الصفحة في: ${loc}`);
};

window.openAddPageModal = function () {
  document.getElementById("new-page-location").value = "";
  document.getElementById("new-page-content").value = "";
  document.getElementById("new-page-counter").textContent = "0 / 500";
  document.getElementById("modal-add-page").classList.remove("hidden");
};

window.confirmAddBookPage = async function () {
  const book = state.works.find((w) => w.id === state.reader.bookId);
  const text = document.getElementById("new-page-content").value.trim();
  const location = document.getElementById("new-page-location").value.trim();
  if (!book || !text) {
    showToast("يرجى كتابة نص الصفحة أولاً.");
    return;
  }
  book.pages.push({ text, location });
  state.reader.pageIndex = book.pages.length - 1;
  awardUserXP(15);
  await persistWorkToFirebase(book);
  closeModal("modal-add-page");
  renderCurrentReaderPage();
  showToast("تمت إضافة الصفحة الجديدة بنجاح.");
};

// موسوعة "معلومات العالم" وخيارات منع الحرق + قائمة الشخصيات المستقلة
window.openWorldInfoModal = function () {
  const book = state.works.find((w) => w.id === state.reader.bookId);
  if (!book) return;

  const isOwner = state.currentUser && state.currentUser.email === book.authorEmail;
  const mode = book.worldInfo.spoilerMode || "open";
  const finishedBook = state.reader.pageIndex >= book.pages.length - 1;

  document.getElementById("writer-spoiler-controls").classList.toggle("hidden", !isOwner);
  document.getElementById("writer-add-world-entry").classList.toggle("hidden", !isOwner);

  document.querySelectorAll("#writer-spoiler-controls .subtool-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.spoiler === mode);
  });

  const spoilerWall = document.getElementById("world-spoiler-wall");
  const worldBody = document.getElementById("world-info-body");

  if (!isOwner && (mode === "locked" || (mode === "after_finish" && !finishedBook))) {
    spoilerWall.classList.remove("hidden");
    worldBody.classList.add("hidden");
    document.getElementById("world-spoiler-wall-msg").textContent =
      mode === "after_finish"
        ? "أغلق الكاتب معلومات العالم لمنع الحرق؛ ستُفتح لك تلقائياً عند وصولك إلى الصفحة الأخيرة من الكتاب."
        : "قام الكاتب بإقفال معلومات العالم حالياً لمنع حرق الأحداث.";
  } else {
    spoilerWall.classList.add("hidden");
    worldBody.classList.remove("hidden");
    renderWorldTabContent();
  }

  document.getElementById("modal-world-info").classList.remove("hidden");
};

window.setWorldSpoilerMode = async function (mode) {
  const book = state.works.find((w) => w.id === state.reader.bookId);
  if (!book) return;
  book.worldInfo.spoilerMode = mode;
  await persistWorkToFirebase(book);
  openWorldInfoModal();
  showToast("تم تحديث إعدادات منع الحرق لمعلومات العالم.");
};

window.switchWorldTab = function (tabName, btn) {
  state.reader.activeWorldTab = tabName;
  document.querySelectorAll(".world-tabs-row .orbit-tab").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");

  const headings = {
    characters: "إضافة شخصية جديدة للقائمة",
    cities: "إضافة مدينة أو معلم لموسوعة العالم",
    events: "إضافة حدث تاريخي لموسوعة العالم",
    lore: "إضافة تفصيل عام عن العالم"
  };
  document.getElementById("writer-entry-heading").textContent = headings[tabName];
  renderWorldTabContent();
};

function renderWorldTabContent() {
  const book = state.works.find((w) => w.id === state.reader.bookId);
  if (!book) return;
  const tab = state.reader.activeWorldTab;
  const isOwner = state.currentUser && state.currentUser.email === book.authorEmail;
  let entries = book.worldInfo[tab] || [];

  // إخفاء الشخصيات المعطّلة عن القارئ بينما يراها الكاتب ليفعّلها أو يعطّلها
  if (!isOwner) {
    entries = entries.filter((e) => e.enabled !== false);
  }

  const container = document.getElementById("world-tab-content");
  if (!entries.length) {
    container.innerHTML = `<p class="section-sub">لا توجد بيانات مضافة في هذا القسم بعد.</p>`;
    return;
  }

  container.innerHTML = entries
    .map(
      (entry, idx) => `
      <div class="world-entry-card">
        <div class="world-entry-header">
          <strong>${entry.title}</strong>
          ${isOwner ? `
            <button type="button" class="subtool-btn ${entry.enabled !== false ? "active" : ""}" onclick="toggleWorldEntryVisibility('${tab}', ${idx})">
              ${entry.enabled !== false ? "مُفعّل للقرّاء" : "مُعطّل (مخفي)"}
            </button>
          ` : ""}
        </div>
        <p class="section-sub">${entry.desc}</p>
      </div>
    `
    )
    .join("");
}

window.addWorldEntryItem = async function () {
  const book = state.works.find((w) => w.id === state.reader.bookId);
  const title = document.getElementById("world-entry-title").value.trim();
  const desc = document.getElementById("world-entry-desc").value.trim();
  if (!book || !title || !desc) {
    showToast("يرجى إدخال الاسم والتفاصيل.");
    return;
  }
  const tab = state.reader.activeWorldTab;
  book.worldInfo[tab].push({ title, desc, enabled: true });
  document.getElementById("world-entry-title").value = "";
  document.getElementById("world-entry-desc").value = "";
  awardUserXP(10);
  await persistWorkToFirebase(book);
  renderWorldTabContent();
  showToast("تمت الإضافة إلى معلومات العالم.");
};

window.toggleWorldEntryVisibility = async function (tab, idx) {
  const book = state.works.find((w) => w.id === state.reader.bookId);
  if (!book) return;
  const item = book.worldInfo[tab][idx];
  item.enabled = item.enabled === false ? true : false;
  await persistWorkToFirebase(book);
  renderWorldTabContent();
};

// ==================== ١١. مكتبتي والإنشاء والتعديل والحذف ====================
window.openCreateChoiceModal = function () {
  if (!requireAuth("يجب تسجيل الدخول أولاً لإنشاء كتاب أو مقال أو خريطة.")) return;
  document.getElementById("modal-create-choice").classList.remove("hidden");
};

window.switchLibraryTab = function (tab, btn) {
  state.activeLibraryTab = tab;
  document.querySelectorAll(".lib-big-tab").forEach((b) => b.classList.remove("active"));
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
  syncAuthUI();

  const typeMap = { books: "book", articles: "article", maps: "map" };
  const myItems = state.works.filter(
    (w) => w.type === typeMap[state.activeLibraryTab] && w.authorEmail === state.currentUser.email
  );
  document.getElementById("library-items-grid").innerHTML = myItems.length
    ? myItems.map((item) => renderWorkCardHTML(item, true)).join("")
    : `<div class="empty-state-card"><p class="section-sub">لا توجد أعمال في هذا القسم بعد. اضغط على علامة (+) بالأعلى للبدء.</p></div>`;
}

window.editOwnedWork = function (id) {
  const item = state.works.find((w) => w.id === id);
  if (!item) return;
  if (item.type === "map") {
    navigateTo("map-studio");
    document.getElementById("map-project-title").value = item.title;
    return;
  }
  state.editingWorkId = id;
  openCreator(item.type, false);
  document.getElementById("creator-modal-title").textContent = `تعديل: ${item.title}`;
  document.getElementById("creator-title").value = item.title;
  document.getElementById("creator-content").value = item.excerpt;
  updateCreatorCharCount(item.excerpt);
};

window.deleteOwnedWork = async function (id) {
  state.works = state.works.filter((w) => w.id !== id);
  localStorage.setItem("madar_works_clean", JSON.stringify(state.works));
  try {
    await deleteDoc(doc(db, "madar_works", id));
  } catch (err) {}
  renderLibraryView();
  renderHomeFeed();
  renderArticlesFeed();
  showToast("تم حذف العمل نهائياً.");
};

window.openCreator = function (type, restoreDraft = false) {
  closeModal("modal-create-choice");
  if (!requireAuth("يجب تسجيل الدخول أولاً لإنشاء محتوى جديد.")) return;

  if (type === "map") {
    navigateTo("map-studio");
    return;
  }

  if (!restoreDraft) state.editingWorkId = null;
  state.creatorType = type;
  const isBook = type === "book";
  const maxChars = isBook ? 500 : 1000;

  document.getElementById("creator-modal-title").textContent = isBook ? "أَنْشِئْ كِتاباً" : "أَنْشِئْ مَقالاً";
  document.getElementById("creator-book-extra").classList.toggle("hidden", !isBook);
  document.getElementById("publish-disclaimer-box").classList.toggle("hidden", !isBook);
  document.getElementById("creator-content-label").textContent = isBook ? "نص الصفحة الأولى" : "نص المقال";

  const textarea = document.getElementById("creator-content");
  textarea.value = "";
  textarea.maxLength = maxChars;
  document.getElementById("creator-title").value = "";
  document.getElementById("creator-chapter-location").value = "";
  updateCreatorCharCount("");

  if (restoreDraft) {
    const saved = JSON.parse(localStorage.getItem("madar_saved_draft") || "null");
    if (saved) {
      document.getElementById("creator-title").value = saved.title || "";
      textarea.value = saved.content || "";
      document.getElementById("creator-chapter-location").value = saved.chapterLocation || "";
      updateCreatorCharCount(textarea.value);
    }
  }

  if (isBook) {
    const maps = state.works.filter((w) => w.type === "map" && w.authorEmail === state.currentUser.email);
    document.getElementById("book-map-options").innerHTML = maps.length
      ? maps.map((m) => `<button type="button" class="custom-select-option" onclick="selectMapForBook('${m.id}', '${m.title}')">${m.title}</button>`).join("")
      : `<div class="custom-select-option">لا توجد خرائط لديك بعد — أنشئ خريطة أولاً</div>`;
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

window.publishCreatedWork = async function () {
  if (!requireAuth("يجب تسجيل الدخول للنشر.")) return;
  const title = document.getElementById("creator-title").value.trim();
  const content = document.getElementById("creator-content").value.trim();
  const chapterLocation = document.getElementById("creator-chapter-location").value.trim();

  if (!title || !content) {
    showToast("يرجى كتابة العنوان والمحتوى قبل النشر.");
    return;
  }

  if (state.editingWorkId) {
    const existing = state.works.find((w) => w.id === state.editingWorkId);
    if (existing) {
      existing.title = title;
      existing.excerpt = content;
      if (existing.pages && existing.pages[0]) existing.pages[0].text = content;
      await persistWorkToFirebase(existing);
    }
    state.editingWorkId = null;
    closeModal("modal-creator");
    renderLibraryView();
    renderHomeFeed();
    renderArticlesFeed();
    showToast("تم حفظ التعديلات بنجاح.");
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
    pages: [{ text: content, location: chapterLocation }],
    worldInfo: { spoilerMode: "open", characters: [], cities: [], events: [], lore: [] },
    author: state.currentUser.username,
    authorEmail: state.currentUser.email,
    likes: 0,
    likedByMe: false,
    rating: 5.0,
    mapId: state.selectedBookMapId,
    comments: []
  };

  state.works.unshift(newWork);
  localStorage.removeItem("madar_saved_draft");
  localStorage.removeItem("madar_last_activity");
  awardUserXP(25);
  await persistWorkToFirebase(newWork);
  closeModal("modal-creator");
  renderHomeFeed();
  renderArticlesFeed();
  showToast("تم نشر عملك بنجاح في منصة مَدار.");
};

// ==================== ١٢. استوديو الخريطة (الدلو + تصنيف المدن والْأَحْداث + القادة والجيوش + التصدير) ====================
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
    if (e.target.closest(".map-pin-marker")) return;
    const mode = state.studio.mode;

    if (mode === "pan") {
      state.studio.isDragging = true;
      state.studio.startX = e.clientX - state.studio.offsetX;
      state.studio.startY = e.clientY - state.studio.offsetY;
    } else if (mode === "draw" || mode === "borders") {
      const pt = getLocalCoords(e.clientX, e.clientY);
      if (state.studio.subtool === "bucket") {
        floodFillCanvas(dCtx, Math.floor(pt.x), Math.floor(pt.y), state.studio.color);
        return;
      }
      state.studio.isDragging = true;
      dCtx.beginPath();
      dCtx.moveTo(pt.x, pt.y);
      dCtx.globalCompositeOperation = state.studio.subtool === "eraser" ? "destination-out" : "source-over";
      dCtx.strokeStyle = state.studio.color;
      dCtx.lineWidth = Number(document.getElementById("brush-size-range").value);
    } else if (["cities", "armies", "events"].includes(mode)) {
      state.studio.pendingPinCoords = getLocalCoords(e.clientX, e.clientY);
      state.studio.editingPinIndex = null;
      openPinConfiguratorModal(mode);
    }
  });

  viewport.addEventListener("pointermove", (e) => {
    if (!state.studio.isDragging) return;
    if (state.studio.mode === "pan") {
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
    dCtx.globalCompositeOperation = "source-over";
  });
}

// خوارزمية الدلو لتعبئة المساحات باللون (Flood Fill)
function floodFillCanvas(ctx, startX, startY, fillHex) {
  const width = 1200;
  const height = 800;
  if (startX < 0 || startY < 0 || startX >= width || startY >= height) return;

  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;
  const rFill = parseInt(fillHex.slice(1, 3), 16);
  const gFill = parseInt(fillHex.slice(3, 5), 16);
  const bFill = parseInt(fillHex.slice(5, 7), 16);

  const startIdx = (startY * width + startX) * 4;
  const r0 = data[startIdx], g0 = data[startIdx + 1], b0 = data[startIdx + 2], a0 = data[startIdx + 3];
  if (r0 === rFill && g0 === gFill && b0 === bFill && a0 === 255) return;

  const stack = [[startX, startY]];
  const visited = new Uint8Array(width * height);

  while (stack.length) {
    const [x, y] = stack.pop();
    const pos = y * width + x;
    if (visited[pos]) continue;
    const idx = pos * 4;
    if (Math.abs(data[idx] - r0) < 25 && Math.abs(data[idx + 1] - g0) < 25 && Math.abs(data[idx + 2] - b0) < 25 && Math.abs(data[idx + 3] - a0) < 25) {
      visited[pos] = 1;
      data[idx] = rFill;
      data[idx + 1] = gFill;
      data[idx + 2] = bFill;
      data[idx + 3] = 255;
      if (x > 0) stack.push([x - 1, y]);
      if (x < width - 1) stack.push([x + 1, y]);
      if (y > 0) stack.push([x, y - 1]);
      if (y < height - 1) stack.push([x, y + 1]);
    }
  }
  ctx.putImageData(imgData, 0, 0);
}

function openPinConfiguratorModal(category, existingPin = null) {
  const titles = {
    cities: "إضافة مدينة أو معلم عمراني",
    armies: "تحديد تحركات القادة والجيوش",
    events: "توثيق حدث تاريخي"
  };
  document.getElementById("pin-modal-title").textContent = existingPin ? `تعديل: ${existingPin.name}` : titles[category];
  const options = PIN_CATEGORIES[category] || PIN_CATEGORIES.cities;
  state.studio.selectedSubtype = existingPin ? existingPin.subtype : options[0].id;

  document.getElementById("pin-subtype-chips").innerHTML = options
    .map(
      (opt) => `
      <button type="button" class="subtype-chip-btn ${opt.id === state.studio.selectedSubtype ? "active" : ""}" onclick="selectPinSubtype('${opt.id}', this)">
        ${opt.svg}
        <span>${opt.label}</span>
      </button>
    `
    )
    .join("");

  document.getElementById("pin-name-input").value = existingPin ? existingPin.name : "";
  document.getElementById("pin-year-input").value = existingPin ? existingPin.year : "";
  document.getElementById("pin-desc-input").value = existingPin ? existingPin.desc : "";
  const scaleVal = existingPin ? existingPin.iconScale : 1;
  document.getElementById("pin-scale-range").value = scaleVal;
  document.getElementById("pin-scale-readout").textContent = `${Math.round(scaleVal * 100)}%`;

  document.getElementById("btn-delete-pin").classList.toggle("hidden", existingPin === null);
  document.getElementById("modal-map-pin").classList.remove("hidden");
}

window.selectPinSubtype = function (subtypeId, btn) {
  state.studio.selectedSubtype = subtypeId;
  document.querySelectorAll(".subtype-chip-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
};

window.confirmAddMapPin = function () {
  const name = document.getElementById("pin-name-input").value.trim();
  const year = document.getElementById("pin-year-input").value.trim();
  const desc = document.getElementById("pin-desc-input").value.trim();
  const iconScale = Number(document.getElementById("pin-scale-range").value);
  if (!name) {
    showToast("يرجى إدخال اسم المعلم.");
    return;
  }

  const category = state.studio.editingPinIndex !== null
    ? state.studio.pins[state.studio.editingPinIndex].category
    : state.studio.mode;

  const subtypeObj = (PIN_CATEGORIES[category] || PIN_CATEGORIES.cities).find((s) => s.id === state.studio.selectedSubtype);

  if (state.studio.editingPinIndex !== null) {
    const p = state.studio.pins[state.studio.editingPinIndex];
    p.name = name;
    p.year = year;
    p.desc = desc;
    p.subtype = state.studio.selectedSubtype;
    p.svg = subtypeObj ? subtypeObj.svg : "";
    p.iconScale = iconScale;
  } else if (state.studio.pendingPinCoords) {
    state.studio.pins.push({
      x: state.studio.pendingPinCoords.x,
      y: state.studio.pendingPinCoords.y,
      category,
      subtype: state.studio.selectedSubtype,
      svg: subtypeObj ? subtypeObj.svg : "",
      name,
      year,
      desc,
      iconScale
    });
  }

  renderAllMapPins();
  closeModal("modal-map-pin");
  showToast(`تم تثبيت "${name}" على الخريطة.`);
};

window.deleteSelectedMapPin = function () {
  if (state.studio.editingPinIndex === null) return;
  state.studio.pins.splice(state.studio.editingPinIndex, 1);
  state.studio.editingPinIndex = null;
  renderAllMapPins();
  closeModal("modal-map-pin");
  showToast("تم حذف المعلم من الخريطة.");
};

function renderAllMapPins() {
  const layer = document.getElementById("map-pins-layer");
  layer.innerHTML = state.studio.pins
    .map(
      (pin, idx) => `
      <div class="map-pin-marker" style="left:${pin.x}px; top:${pin.y}px; transform: translate(-50%, -100%) scale(${pin.iconScale || 1});" onclick="inspectMapPin(${idx})">
        ${pin.svg || ""}
        <span>${pin.name}${pin.year ? ` (${pin.year})` : ""}</span>
      </div>
    `
    )
    .join("");
}

window.inspectMapPin = function (idx) {
  const pin = state.studio.pins[idx];
  if (!pin) return;
  state.studio.editingPinIndex = idx;
  openPinConfiguratorModal(pin.category, pin);
};

// تصدير الخريطة كصورة PNG بعلامة مائية باسم مَدار
window.exportMapAsImage = function () {
  const exportCanvas = document.createElement("canvas");
  exportCanvas.width = 1200;
  exportCanvas.height = 800;
  const ctx = exportCanvas.getContext("2d");

  ctx.drawImage(document.getElementById("map-base-canvas"), 0, 0);
  ctx.drawImage(document.getElementById("map-draw-canvas"), 0, 0);

  // علامة مائية باسم المنصة لحفظ الحقوق
  ctx.fillStyle = "rgba(18, 69, 59, 0.85)";
  ctx.fillRect(1020, 745, 160, 38);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 20px Amiri, serif";
  ctx.textAlign = "center";
  ctx.fillText("منصة مَدار", 1100, 770);

  const link = document.createElement("a");
  link.download = `${document.getElementById("map-project-title").value.trim() || "خريطة-مدار"}.png`;
  link.href = exportCanvas.toDataURL("image/png");
  link.click();
  showToast("تم تصدير الخريطة كصورة عالية الجودة.");
};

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

window.saveCurrentMap = async function () {
  if (!requireAuth("يجب تسجيل الدخول لحفظ الخريطة.")) return;
  const title = document.getElementById("map-project-title").value.trim() || "خريطة جديدة";
  const newMap = {
    id: `map-${Date.now()}`,
    type: "map",
    title,
    excerpt: `خريطة تفاعلية تضم ${state.studio.pins.length} معالم ومواقع مثبتة.`,
    author: state.currentUser.username,
    authorEmail: state.currentUser.email,
    likes: 0,
    likedByMe: false,
    rating: 5.0,
    comments: []
  };
  state.works.unshift(newMap);
  awardUserXP(20);
  await persistWorkToFirebase(newMap);
  renderHomeFeed();
  showToast("تم حفظ الخريطة وإضافتها إلى مكتبتك.");
};

// ==================== ١٣. دليل دلالات الأيقونات ====================
function renderIconsGuide() {
  const iconsList = [
    { title: "علامة الزائد (+)", desc: "لإنشاء كتاب تفاعلي جديد، مقال أدبي، أو رسم خريطة لعالمك." },
    { title: "أيقونة البحث", desc: "للبحث الفوري عن الكتب، الخرائط، المقالات، وأسماء الكُتّاب." },
    { title: "أيقونة الهلال / الشمس", desc: "للتبديل الفوري بين الوضع النهاري الأبيض والوضع المظلم الزمردي." },
    { title: "قلم الريشة الطويلة (السحب)", desc: "لتحريك الخريطة واستكشاف أرجائها بسلاسة دون تعديل الرسم." },
    { title: "الفرشاة والدلو والممحاة", desc: "أدوات رسم التضاريس وتلوين المساحات المغلقة ومحو التعديلات." },
    { title: "الحدود", desc: "لرسم الحدود السياسية والفواصل بين الممالك والأقاليم." },
    { title: "المدن (مدينة، قرية، ميناء، مخيم، قلعة)", desc: "لتحديد نوع كل تجمع عمراني على الخريطة بأيقونته الخاصة." },
    { title: "القادة والجيوش", desc: "لتتبع تحركات القادة العسكريين ومواقع التخييم والمعسكرات." },
    { title: "الْأَحْداث (معركة، تحالف، زواج سياسي، تتويج)", desc: "لتوثيق الوقائع التاريخية المفصلية في مواقعها الجغرافية." },
    { title: "معلومات العالم", desc: "موسوعة تضم الشخصيات والمدن والْأَحْداث مع خيارات منع الحرق." }
  ];

  document.getElementById("icons-guide-grid").innerHTML = iconsList
    .map(
      (item) => `
      <article class="work-card">
        <span class="work-card-badge">دليل الاستخدام</span>
        <h3 class="work-card-title">${item.title}</h3>
        <p class="work-card-excerpt">${item.desc}</p>
      </article>
    `
    )
    .join("");
}

// ==================== ١٤. ٣٠ سؤالاً وجواباً حول تقنيات منصة مَدار ====================
function renderFaqList() {
  const faqs = [
    { q: "١. ما هي منصة مَدار؟", a: "مَدار هي منصة عربية متخصصة في بناء العوالم الخيالية وربط الروايات والكتب التفاعلية بالخرائط والشخصيات والْأَحْداث." },
    { q: "٢. كيف تعمل تقنية الخبرة في المنصة؟", a: "تكسب نقاط الخبرة تلقائياً عند نشر الكتب المكتملة، رسم الخرائط، توثيق الْأَحْداث، وتفاعل القرّاء مع أعمالك." },
    { q: "٣. ما فائدة رفع مستوى الخبرة للكاتب؟", a: "تمنحك مستويات الخبرة شارات توثيق وتقديراً أعلى في قوائم الكُتّاب المميزين وتزيد من ظهور أعمالك." },
    { q: "٤. كيف تعمل ميزة «رجّعني» عند الدخول للموقع؟", a: "عند عودتك للمنصة يظهر شريط لمدة ٣٠ ثانية يعلمك بآخر صفحة كنت تقرأها أو مسودة كنت تكتبها ليعيدك إليها بضغطة واحدة." },
    { q: "٥. كيف تعمل موسوعة «معلومات العالم» ومنع الحرق؟", a: "تتيح للكاتب تدوين الشخصيات والمدن والْأَحْداث مع خيار إقفالها لمنع الحرق أو فتحها تلقائياً عند إنهاء القارئ للكتاب." },
    { q: "٦. كيف تُعرض الشخصيات في المنصة؟", a: "تُعرض الشخصيات في قائمة موسوعية مستقلة لكل عالم مع مفاتيح تفعيل وتعطيل لكل شخصية، بينما تُثبَّت تحركات القادة والجيوش على الخريطة." },
    { q: "٧. ما تصنيفات المدن المتاحة في استوديو الخريطة؟", a: "يمكنك تحديد المعلم كمدينة كبرى، قرية، ميناء، مخيم عسكري، مدينة تجارية، أو قلعة وحصن." },
    { q: "٨. ما تصنيفات الْأَحْداث المتاحة على الخريطة؟", a: "تشمل المعارك، التحالفات، الزواج السياسي، التتويج، والكوارث التاريخية، ولكل منها أيقونتها الخاصة." },
    { q: "٩. هل يمكنني تكبير أو تصغير أيقونات الخريطة؟", a: "نعم، عند إضافة أو تعديل أي معلم على الخريطة يتوفر شريط للتحكم بحجم الأيقونة بدقة." },
    { q: "١٠. كيف تعمل أداة الدلو في استوديو الخريطة؟", a: "اختر أداة الدلو من شريط الرسم العلوي ثم اضغط داخل أي مساحة مغلقة لتعبئتها فوراً باللون المختار." },
    { q: "١١. كيف أربط صفحة من الكتاب بموقع على الخريطة؟", a: "أثناء كتابة أو إضافة صفحة لكتابك، اكتب اسم الموقع الجغرافي ليظهر زر خاص للقارئ يوضح مكان أحداث الصفحة." },
    { q: "١٢. هل تُحفظ مسوداتي تلقائياً أثناء الكتابة؟", a: "نعم، يحفظ النظام مسودتك تلقائياً كل ١٠ ثوانٍ لحمايتها من الضياع." },
    { q: "١٣. كيف أستخدم وضع القراءة الورقية وتكبير الخط؟", a: "داخل قارئ الكتاب، استخدم أزرار (أ+) و(أ-) لتكبير وتصغير الخط، وزر (لون الورق) لتفعيل الخلفية الدافئة المريحة للعين." },
    { q: "١٤. كيف أصدّر خريطتي كصورة؟", a: "اضغط على زر (تصدير صورة) في شريط الاستوديو العلوي لتحميل الخريطة بصيغة PNG مع علامة مائية باسم مَدار." },
    { q: "١٥. هل يمكنني التفاعل أو النشر بدون حساب؟", a: "يمكن للزائر تصفح وقراءة الكتب والمقالات والخرائط فقط، أما النشر والإعجاب والتعليق فيتطلب تسجيل الدخول." },
    { q: "١٦. كيف أعدل أو أحذف أعمالي المنشورة؟", a: "ادخل إلى قسم مكتبتي في الشريط العلوي وستجد أزرار التعديل والحذف وإضافة الصفحات تحت كل عمل يخصك." },
    { q: "١٧. كيف أغير صورتي الشخصية أو البانر؟", a: "اضغط على صورتك أعلى اليسار لفتح إعدادات الملف الشخصي، ثم اضغط مباشرة على الصورة أو البانر لاختيار صورة جديدة." },
    { q: "١٨. ما شروط اختيار اسم المستخدم؟", a: "يجب ألا يقل اسم المستخدم عن ٤ أحرف وأن يكون فريداً غير مستخدم من قِبل عضو آخر." },
    { q: "١٩. كيف يعمل نظام اقتراح أسماء المستخدمين؟", a: "عند كتابة بريدك الإلكتروني أثناء التسجيل، يولد النظام تلقائياً ٤ أسماء مستخدمين مقترحة ومشتقة من بريدك." },
    { q: "٢٠. كيف أبدل بين الوضع النهاري والوضع المظلم؟", a: "اضغط على أيقونة الهلال/الشمس في الشريط العلوي للتحول فوراً بين الأبيض النقي والأسود الزمردي." },
    { q: "٢١. أين أجد شرح أيقونات الموقع؟", a: "اضغط على رابط (دليل الأيقونات) في أسفل الصفحة الرئيسية لعرض شرح مختصر لكل أيقونة." },
    { q: "٢٢. كيف أبلّغ الإدارة عن محتوى مخالف؟", a: "اضغط على كلمة (إبلاغ) أعلى أي بطاقة عمل ليصل البلاغ فوراً إلى لوحة تحكم الإدارة." },
    { q: "٢٣. ما الفرق بين أداة السحب وأداة الرسم؟", a: "أداة السحب (قلم الريشة الطويلة) مخصصة لتحريك الخريطة واستعراضها، بينما أداة الرسم تفعل الفرشاة والدلو والممحاة." },
    { q: "٢٤. كيف أرفع صورة خريطة جاهزة صممتها مسبقاً؟", a: "داخل استوديو الخريطة، اضغط على زر رفع خريطة في الشريط السفلي واختر الصورة من جهازك." },
    { q: "٢٥. كيف أبحث عن كاتب أو رواية محددة؟", a: "اضغط على أيقونة البحث في الشريط العلوي واكتب اسم الكتاب أو الكاتب أو الخريطة." },
    { q: "٢٦. كيف أتواصل مع إدارة المنصة؟", a: "انتقل إلى صفحة اتصل بالدعم في أسفل الموقع، أكمل التحقق البشري، وأرسل رسالتك مباشرة للإدارة أو تواصل عبر حساب X." },
    { q: "٢٧. لماذا توجد فترة تهدئة بعد إرسال رسالة للدعم؟", a: "لحماية المنصة من الرسائل الآلية المزعجة وضمان وصول استفسارات المستخدمين الحقيقيين بوضوح." },
    { q: "٢٨. كيف أعود للصفحة السابقة أثناء التصفح؟", a: "يتوفر زر رجوع في أعلى كل صفحة فرعية ليعيدك بسلاسة إلى الصفحة التي كنت فيها." },
    { q: "٢٩. كيف أعيد توسيط الخريطة إذا ضعت أثناء التكبير؟", a: "اضغط على زر توسيط في شريط الاستوديو العلوي لإعادة الخريطة إلى حجمها وموضعها الأصلي فوراً." },
    { q: "٣٠. هل ستتوفر ميزات إضافية مستقبلاً؟", a: "نعمل باستمرار على تطوير أدوات بناء العوالم وإضافة مزايا متقدمة كالخط الزمني التفاعلي في التحديثات القادمة." }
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

// ==================== ١٥. الدعم الفني ولوحة تحكم الأدمن ====================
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
  if (document.getElementById("support-honeypot").value !== "") return;

  if (!state.humanVerified) {
    showToast("يرجى سحب الريشة إلى المحبرة للتأكيد أنك لست روبوتاً.");
    return;
  }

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

window.loadAdminMessages = async function () {
  if (!state.currentUser || state.currentUser.email !== ADMIN_EMAIL) {
    showToast("هذه الصفحة مخصصة لإدارة المنصة فقط.");
    navigateTo("home");
    return;
  }

  const container = document.getElementById("admin-messages-container");
  container.innerHTML = `<p class="section-sub">جارٍ جلب الرسائل والبلاغات من السحابة...</p>`;

  try {
    const q = query(collection(db, "support_messages"), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
      container.innerHTML = `<p class="section-sub">لا توجد رسائل أو بلاغات واردة حتى الآن.</p>`;
      return;
    }

    container.innerHTML = snapshot.docs
      .map((docItem) => {
        const d = docItem.data();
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
