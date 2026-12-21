const translations = {
  en: {
    siteTitle: "Urban Broccoli Hub",
    siteSubtitle: "All-in-One Open-Source Utilities for Writers, AI & Developers",
    tabWriting: "Writing & Text",
    tabAi: "AI & LLM",
    tabSecurity: "Security & Privacy",
    tabDev: "Developer Tools",
    tagWriting: "Writing",
    storyTitle: "Story & Text Analyzer",
    storyPlaceholder: "Paste your story chapter, article, or notes here...",
    wordsLabel: "Words",
    charsLabel: "Chars",
    parasLabel: "Paragraphs",
    readTimeLabel: "Read Time",
    copyCleanBtn: "Copy Clean Text",
    clearBtn: "Clear",
    tagTextOps: "Formatting",
    cleanerTitle: "Text Case & Cleaner",
    cleanerPlaceholder: "Enter messy text or English sentences to format...",
    cleanSpacesBtn: "Clean Spaces",
    reverseBtn: "Reverse",
    copyShortBtn: "Copy",
    copiedBtn: "Copied!",
    tagAi: "AI & LLM",
    tokenTitle: "LLM Token & Cost Estimator",
    tokenPlaceholder: "Paste your Arabic or English prompt to estimate tokens & Claude costs...",
    tokensLabel: "Est. Tokens",
    sonnetLabel: "Claude Sonnet ($3/1M)",
    haikuLabel: "Claude Haiku ($0.80/1M)",
    tagPrompt: "Prompt Engineering",
    promptTitle: "Prompt Structurer",
    rolePlaceholder: "Role (e.g. Senior Frontend Architect)",
    taskPlaceholder: "Task (e.g. Build a responsive dashboard)",
    constraintsPlaceholder: "Constraints (e.g. Vanilla JS only, RTL support)",
    formatPlaceholder: "Output Format (e.g. 3 separate code blocks)",
    promptOutputPlaceholder: "Structured prompt will appear here...",
    buildPromptBtn: "Build Prompt",
    tagSecurity: "Security",
    passTitle: "Secure Password Generator",
    generatePassBtn: "New",
    strengthLabel: "Strength:",
    strengthWeak: "Weak",
    strengthMedium: "Medium",
    strengthStrong: "Strong",
    lengthLabel: "Length:",
    incNumbers: "Numbers (0-9)",
    incSymbols: "Symbols (!@#$)",
    tagCrypto: "Cryptography",
    hashTitle: "Hash & Base64 Tool",
    cryptoPlaceholder: "Enter text to encode, decode, or hash...",
    b64EncodeBtn: "Base64 Encode",
    b64DecodeBtn: "Base64 Decode",
    sha256Btn: "SHA-256 Hash",
    cryptoOutputPlaceholder: "Result will appear here...",
    invalidB64: "Invalid Base64 string.",
    tagDev: "Developer",
    jsonTitle: "JSON Formatter & Validator",
    jsonPlaceholder: 'Paste raw JSON here, e.g. {"name":"Mazen","status":"active"}',
    formatBtn: "Format JSON",
    minifyBtn: "Minify",
    validFormatted: "Valid JSON formatted successfully.",
    validMinified: "Valid JSON minified.",
    invalidJson: "Invalid JSON: ",
    tagQr: "QR Utility",
    qrTitle: "Instant QR Code Generator",
    qrPlaceholder: "Enter URL or text...",
    generateQrBtn: "Generate",
    downloadQrBtn: "Download PNG",
    footerText: "Open Source under MIT License • 100% Client-Side Privacy",
    minUnit: "min"
  },
  ar: {
    siteTitle: "منصة أدوات Urban Broccoli",
    siteSubtitle: "مجموعة أدوات شاملة ومفتوحة المصدر للكتابة، الذكاء الاصطناعي، الأمان والبرمجة",
    tabWriting: "الكتابة والنصوص",
    tabAi: "الذكاء الاصطناعي",
    tabSecurity: "الأمان والخصوصية",
    tabDev: "أدوات البرمجة",
    tagWriting: "الكتابة",
    storyTitle: "محلل القصص والنصوص",
    storyPlaceholder: "الصق فصل قصتك، مقالك، أو ملاحظاتك هنا...",
    wordsLabel: "الكلمات",
    charsLabel: "الأحرف",
    parasLabel: "الفقرات",
    readTimeLabel: "وقت القراءة",
    copyCleanBtn: "نسخ النص المنظف",
    clearBtn: "مسح",
    tagTextOps: "تنسيق النصوص",
    cleanerTitle: "محول ومنسق النصوص",
    cleanerPlaceholder: "أدخل النص لتنظيف المسافات أو تحويل حالة الأحرف الإنجليزية...",
    cleanSpacesBtn: "تنظيف المسافات",
    reverseBtn: "عكس النص",
    copyShortBtn: "نسخ",
    copiedBtn: "تم النسخ!",
    tagAi: "الذكاء الاصطناعي",
    tokenTitle: "حاسبة التوكنز وتكلفة النماذج",
    tokenPlaceholder: "الصق البرومبت بالعربية أو الإنجليزية لحساب التوكنز وتكلفة Claude...",
    tokensLabel: "التوكنز التقريبية",
    sonnetLabel: "تكلفة Sonnet ($3/1M)",
    haikuLabel: "تكلفة Haiku ($0.80/1M)",
    tagPrompt: "هندسة الأوامر",
    promptTitle: "منشئ ومهيئ البرومبت",
    rolePlaceholder: "الدور (مثال: مطور واجهات أمامية محترف)",
    taskPlaceholder: "المهمة (مثال: بناء لوحة تحكم متجاوبة)",
    constraintsPlaceholder: "القيود (مثال: كود نظيف بدون مكتبات، يدعم العربية)",
    formatPlaceholder: "صيغة المخرجات (مثال: 3 ملفات منفصلة)",
    promptOutputPlaceholder: "سيظهر البرومبت المنسق هنا...",
    buildPromptBtn: "تجميع البرومبت",
    tagSecurity: "الحماية",
    passTitle: "مولد كلمات المرور القوية",
    generatePassBtn: "جديد",
    strengthLabel: "القوة:",
    strengthWeak: "ضعيفة",
    strengthMedium: "متوسطة",
    strengthStrong: "قوية جداً",
    lengthLabel: "الطول:",
    incNumbers: "أرقام (0-9)",
    incSymbols: "رموز (!@#$)",
    tagCrypto: "التشفير",
    hashTitle: "مولد التشفير و Base64",
    cryptoPlaceholder: "اكتب النص لتشفيره أو فك تشفيره...",
    b64EncodeBtn: "تشفير Base64",
    b64DecodeBtn: "فك Base64",
    sha256Btn: "بصمة SHA-256",
    cryptoOutputPlaceholder: "ستظهر النتيجة هنا...",
    invalidB64: "نص Base64 غير صالح.",
    tagDev: "للمطورين",
    jsonTitle: "منسق ومصحح JSON",
    jsonPlaceholder: 'الصق كود JSON هنا، مثال: {"name":"Mazen","status":"active"}',
    formatBtn: "تنسيق الكود",
    minifyBtn: "ضغط الكود",
    validFormatted: "تم تنسيق كود JSON بنجاح.",
    validMinified: "تم ضغط كود JSON بنجاح.",
    invalidJson: "خطأ في صيغة JSON: ",
    tagQr: "الباركود",
    qrTitle: "مولد الباركود الفوري (QR)",
    qrPlaceholder: "اكتب الرابط أو النص هنا...",
    generateQrBtn: "توليد",
    downloadQrBtn: "تحميل صورة PNG",
    footerText: "مفتوح المصدر برخصة MIT • خصوصية 100% داخل متصفحك",
    minUnit: "دقيقة"
  }
};

let currentLang = localStorage.getItem("ub_hub_lang") || "en";
let activeTab = "writing";

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("ub_hub_lang", lang);
  const t = translations[lang];

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.textContent = lang === "en" ? "العربية" : "English";
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (t[key]) el.placeholder = t[key];
  });

  if (typeof updateStoryStats === "function") updateStoryStats();
  if (typeof updateStrengthUI === "function") updateStrengthUI();
}

window.toggleLanguage = function () {
  applyLanguage(currentLang === "en" ? "ar" : "en");
};

window.switchTab = function (tabName) {
  activeTab = tabName;
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `section-${tabName}`);
  });
  initCanvasParticles();
};

function flashCopyButton(btn, originalKey) {
  btn.textContent = translations[currentLang].copiedBtn;
  setTimeout(() => {
    btn.textContent = translations[currentLang][originalKey];
  }, 1500);
}

// ==========================================
// 1. WRITING & TEXT TOOLS
// ==========================================
function updateStoryStats() {
  const input = document.getElementById("story-input");
  if (!input) return;
  const raw = input.value;
  const trimmed = raw.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const chars = raw.length;
  const paras = trimmed ? trimmed.split(/\n+/).filter((p) => p.trim().length > 0).length : 0;
  const minutes = words === 0 ? 0 : Math.max(1, Math.ceil(words / 200));

  document.getElementById("story-words").textContent = words;
  document.getElementById("story-chars").textContent = chars;
  document.getElementById("story-paras").textContent = paras;
  document.getElementById("story-time").textContent = `${minutes} ${translations[currentLang].minUnit}`;
}

// ==========================================
// 2. SECURITY STRENGTH UI
// ==========================================
function updateStrengthUI() {
  const lenEl = document.getElementById("pass-length");
  const numEl = document.getElementById("inc-numbers");
  const symEl = document.getElementById("inc-symbols");
  const fill = document.getElementById("strength-fill");
  const text = document.getElementById("strength-text");
  if (!lenEl || !fill || !text) return;

  const len = Number(lenEl.value);
  let score = 0;
  if (len >= 12) score += 1;
  if (len >= 16) score += 1;
  if (numEl && numEl.checked) score += 1;
  if (symEl && symEl.checked) score += 1;

  const t = translations[currentLang];
  if (score <= 1) {
    fill.style.width = "33%";
    fill.style.backgroundColor = "#f87171";
    text.textContent = t.strengthWeak;
  } else if (score <= 3) {
    fill.style.width = "66%";
    fill.style.backgroundColor = "#fbbf24";
    text.textContent = t.strengthMedium;
  } else {
    fill.style.width = "100%";
    fill.style.backgroundColor = "#34d399";
    text.textContent = t.strengthStrong;
  }
}

function generatePassword() {
  const len = Number(document.getElementById("pass-length").value);
  const useNums = document.getElementById("inc-numbers").checked;
  const useSyms = document.getElementById("inc-symbols").checked;

  let charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  if (useNums) charset += "0123456789";
  if (useSyms) charset += "!@#$%^&*()_+-=[]{}|;:,.<>?";

  const randomValues = new Uint32Array(len);
  window.crypto.getRandomValues(randomValues);

  let result = "";
  for (let i = 0; i < len; i++) {
    result += charset[randomValues[i] % charset.length];
  }
  document.getElementById("password-output").value = result;
  updateStrengthUI();
}

// ==========================================
// 3. ANIMATED SECTION BACKGROUNDS (CANVAS)
// ==========================================
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");
let particles = [];
let waveOffset = 0;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function initCanvasParticles() {
  particles = [];
  const count = Math.min(45, Math.floor((canvas.width * canvas.height) / 22000));
  const codeSnippets = ["{ }", "</>", "01", "=>", "fn()", "[]", "&&"];

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      size: Math.random() * 2.5 + 1.5,
      symbol: codeSnippets[i % codeSnippets.length],
      alpha: Math.random() * 0.35 + 0.1
    });
  }
}

function animateBackground() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (activeTab === "writing") {
    // Flowing ink waves
    waveOffset += 0.012;
    for (let w = 0; w < 3; w++) {
      ctx.beginPath();
      ctx.strokeStyle = `rgba(244, 114, 182, ${0.12 - w * 0.03})`;
      ctx.lineWidth = 2;
      for (let x = 0; x <= canvas.width; x += 20) {
        const y =
          canvas.height * (0.35 + w * 0.15) +
          Math.sin(x * 0.004 + waveOffset + w) * 45;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  } else if (activeTab === "ai") {
    // Neural network nodes & links
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(167, 139, 250, 0.45)";
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(167, 139, 250, ${(1 - dist / 130) * 0.18})`;
          ctx.stroke();
        }
      }
    }
  } else if (activeTab === "security") {
    // Radar shield rings & matrix grid
    waveOffset += 0.4;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    for (let r = 0; r < 4; r++) {
      const radius = ((waveOffset + r * 140) % 560) + 40;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(52, 211, 153, ${Math.max(0, 0.16 - radius / 3600)})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  } else if (activeTab === "dev") {
    // Floating code symbols
    ctx.font = "600 14px Inter, monospace";
    for (const p of particles) {
      p.y -= 0.35;
      if (p.y < -20) p.y = canvas.height + 20;
      ctx.fillStyle = `rgba(56, 189, 248, ${p.alpha})`;
      ctx.fillText(p.symbol, p.x, p.y);
    }
  }

  requestAnimationFrame(animateBackground);
}

// ==========================================
// 4. DOM READY INITIALIZATION
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  resizeCanvas();
  initCanvasParticles();
  animateBackground();
  window.addEventListener("resize", () => {
    resizeCanvas();
    initCanvasParticles();
  });

  // Story Analyzer Events
  const storyInput = document.getElementById("story-input");
  storyInput.addEventListener("input", updateStoryStats);

  document.getElementById("copy-story").addEventListener("click", (e) => {
    const clean = storyInput.value.replace(/\s+/g, " ").trim();
    if (!clean) return;
    navigator.clipboard.writeText(clean);
    flashCopyButton(e.target, "copyCleanBtn");
  });

  document.getElementById("clear-story").addEventListener("click", () => {
    storyInput.value = "";
    updateStoryStats();
  });

  // Text Case & Cleaner Events
  const cleanerInput = document.getElementById("cleaner-input");
  document.getElementById("clean-spaces").addEventListener("click", () => {
    cleanerInput.value = cleanerInput.value
      .split("\n")
      .map((line) => line.replace(/\s+/g, " ").trim())
      .filter((line) => line.length > 0)
      .join("\n");
  });

  document.getElementById("reverse-text").addEventListener("click", () => {
    cleanerInput.value = Array.from(cleanerInput.value).reverse().join("");
  });

  document.getElementById("upper-text").addEventListener("click", () => {
    cleanerInput.value = cleanerInput.value.toUpperCase();
  });

  document.getElementById("lower-text").addEventListener("click", () => {
    cleanerInput.value = cleanerInput.value.toLowerCase();
  });

  document.getElementById("title-text").addEventListener("click", () => {
    cleanerInput.value = cleanerInput.value.replace(/\w\S*/g, (txt) =>
      txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase()
    );
  });

  document.getElementById("copy-cleaner").addEventListener("click", (e) => {
    if (!cleanerInput.value) return;
    navigator.clipboard.writeText(cleanerInput.value);
    flashCopyButton(e.target, "copyShortBtn");
  });

  // AI Token & Cost Estimator
  const tokenInput = document.getElementById("token-input");
  tokenInput.addEventListener("input", () => {
    const text = tokenInput.value;
    const chars = text.length;
    const nonAscii = (text.match(/[^\x00-\x7F]/g) || []).length;
    const ascii = chars - nonAscii;
    const estTokens = Math.ceil(ascii / 4 + nonAscii / 2);

    document.getElementById("char-count").textContent = chars;
    document.getElementById("token-count").textContent = estTokens;
    document.getElementById("sonnet-cost").textContent = ((estTokens / 1_000_000) * 3.0).toFixed(5);
    document.getElementById("haiku-cost").textContent = ((estTokens / 1_000_000) * 0.8).toFixed(5);
  });

  // Prompt Structurer
  document.getElementById("build-prompt").addEventListener("click", () => {
    const role = document.getElementById("prompt-role").value.trim();
    const task = document.getElementById("prompt-task").value.trim();
    const constraints = document.getElementById("prompt-constraints").value.trim();
    const format = document.getElementById("prompt-format").value.trim();

    const parts = [];
    if (role) parts.push(`### Role\n${role}`);
    if (task) parts.push(`### Task\n${task}`);
    if (constraints) parts.push(`### Constraints\n${constraints}`);
    if (format) parts.push(`### Output Format\n${format}`);

    document.getElementById("prompt-output").value = parts.join("\n\n");
  });

  document.getElementById("copy-prompt").addEventListener("click", (e) => {
    const out = document.getElementById("prompt-output").value;
    if (!out) return;
    navigator.clipboard.writeText(out);
    flashCopyButton(e.target, "copyShortBtn");
  });

  // Password Generator Events
  const passLength = document.getElementById("pass-length");
  passLength.addEventListener("input", () => {
    document.getElementById("length-val").textContent = passLength.value;
    generatePassword();
  });
  document.getElementById("inc-numbers").addEventListener("change", generatePassword);
  document.getElementById("inc-symbols").addEventListener("change", generatePassword);
  document.getElementById("generate-pass").addEventListener("click", generatePassword);

  document.getElementById("copy-pass").addEventListener("click", (e) => {
    const val = document.getElementById("password-output").value;
    if (!val) return;
    navigator.clipboard.writeText(val);
    flashCopyButton(e.target, "copyShortBtn");
  });

  // Hash & Base64 Events
  const cryptoInput = document.getElementById("crypto-input");
  const cryptoOutput = document.getElementById("crypto-output");

  document.getElementById("b64-encode").addEventListener("click", () => {
    const text = cryptoInput.value;
    const bytes = new TextEncoder().encode(text);
    const binString = Array.from(bytes, (b) => String.fromCodePoint(b)).join("");
    cryptoOutput.value = btoa(binString);
  });

  document.getElementById("b64-decode").addEventListener("click", () => {
    try {
      const binString = atob(cryptoInput.value.trim());
      const bytes = Uint8Array.from(binString, (m) => m.codePointAt(0));
      cryptoOutput.value = new TextDecoder().decode(bytes);
    } catch {
      cryptoOutput.value = translations[currentLang].invalidB64;
    }
  });

  document.getElementById("sha256-btn").addEventListener("click", async () => {
    const msgUint8 = new TextEncoder().encode(cryptoInput.value);
    const hashBuffer = await crypto.subtle.digest("SHA-256", msgUint8);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    cryptoOutput.value = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
  });

  document.getElementById("copy-crypto").addEventListener("click", (e) => {
    if (!cryptoOutput.value) return;
    navigator.clipboard.writeText(cryptoOutput.value);
    flashCopyButton(e.target, "copyShortBtn");
  });

  // JSON Formatter Events
  const jsonInput = document.getElementById("json-input");
  const jsonStatus = document.getElementById("json-status");

  document.getElementById("format-json").addEventListener("click", () => {
    try {
      const parsed = JSON.parse(jsonInput.value);
      jsonInput.value = JSON.stringify(parsed, null, 2);
      jsonStatus.textContent = translations[currentLang].validFormatted;
      jsonStatus.style.color = "#4ade80";
    } catch (err) {
      jsonStatus.textContent = translations[currentLang].invalidJson + err.message;
      jsonStatus.style.color = "#f87171";
    }
  });

  document.getElementById("minify-json").addEventListener("click", () => {
    try {
      const parsed = JSON.parse(jsonInput.value);
      jsonInput.value = JSON.stringify(parsed);
      jsonStatus.textContent = translations[currentLang].validMinified;
      jsonStatus.style.color = "#4ade80";
    } catch (err) {
      jsonStatus.textContent = translations[currentLang].invalidJson + err.message;
      jsonStatus.style.color = "#f87171";
    }
  });

  document.getElementById("copy-json").addEventListener("click", (e) => {
    if (!jsonInput.value) return;
    navigator.clipboard.writeText(jsonInput.value);
    flashCopyButton(e.target, "copyShortBtn");
  });

  // QR Code Generator Events
  document.getElementById("generate-qr").addEventListener("click", async () => {
    const data = document.getElementById("qr-input").value.trim();
    if (!data) return;
    const apiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(data)}`;
    const qrImage = document.getElementById("qr-image");
    const qrResult = document.getElementById("qr-result");
    const downloadQr = document.getElementById("download-qr");

    qrImage.src = apiUrl;
    qrResult.classList.remove("hidden");

    try {
      const res = await fetch(apiUrl);
      const blob = await res.blob();
      downloadQr.href = URL.createObjectURL(blob);
    } catch {
      downloadQr.href = apiUrl;
    }
  });

  // Initialize defaults
  generatePassword();
  applyLanguage(currentLang);
});
