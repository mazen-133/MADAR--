(function () {
  if (window.__MADAR_PATCH_LOADED_V2__) return;
  window.__MADAR_PATCH_LOADED_V2__ = true;

  // ضع إعدادات مشروع Firebase هنا عند جاهزيتها (اتركها فارغة لاستخدام الحفظ الاحتياطي الآمن)
  const FIREBASE_CONFIG = {
    apiKey:0x4AAAAAAG8lpsJKNxDt7980 "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: "",
    databaseURL: ""
  };

  // 1. تنسيقات إضافية للطبقات وزر الإبلاغ
  if (!document.getElementById("madar-patch-style")) {
    const st = document.createElement("style");
    st.id = "madar-patch-style";
    st.textContent = `
      .madar-patch-panel{margin:10px 0 14px;padding:12px;border-radius:12px;background:var(--bg-card);border:1px solid var(--border-color)}
      .truth-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}
      .truth-tab{padding:6px 12px;border-radius:999px;border:1px solid var(--border-color);background:var(--bg-main);color:var(--text-muted);font-family:inherit;font-size:.82rem;font-weight:700;cursor:pointer}
      .truth-tab.active{background:var(--accent);color:var(--bg-main);border-color:var(--accent)}
      .fault-box{background:var(--bg-main);border:1px solid var(--border-color);border-inline-start:3px solid var(--accent);border-radius:10px;padding:10px 12px;font-size:.92rem;line-height:1.75}
      .madar-report-btn{padding:6px 12px;border-radius:9px;border:1px solid rgba(185,28,28,.45);background:rgba(185,28,28,.08);color:#b91c1c;font-family:inherit;font-size:.82rem;font-weight:700;cursor:pointer}
      .madar-report-box{display:flex;flex-direction:column;gap:8px;margin-top:8px}
      .madar-report-box select,.madar-report-box textarea{width:100%;padding:9px 11px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-main);color:var(--text-main);font-family:inherit}
    `;
    document.head.appendChild(st);
  }

  // 2. إرسال البلاغ إلى Firebase (REST Firestore/RTDB إن وُجدت الإعدادات) + حفظ محلي مضمون
  async function sendReportToFirebase(payload) {
    try {
      const existing = JSON.parse(localStorage.getItem("madar_reports") || "[]");
      existing.unshift(payload);
      localStorage.setItem("madar_reports", JSON.stringify(existing));
    } catch (_) {}

    if (FIREBASE_CONFIG.projectId && FIREBASE_CONFIG.apiKey) {
      const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(FIREBASE_CONFIG.projectId)}/databases/(default)/documents/reports?key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`;
      const body = {
        fields: {
          targetType: { stringValue: String(payload.targetType || "") },
          targetId: { stringValue: String(payload.targetId || "") },
          targetTitle: { stringValue: String(payload.targetTitle || "") },
          reason: { stringValue: String(payload.reason || "") },
          details: { stringValue: String(payload.details || "") },
          reporter: { stringValue: String(payload.reporter || "guest") },
          createdAt: { integerValue: String(payload.createdAt || Date.now()) }
        }
      };
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      if (!res.ok) throw new Error("Firestore request failed");
      return "firebase";
    }

    if (FIREBASE_CONFIG.databaseURL) {
      const base = FIREBASE_CONFIG.databaseURL.replace(/\/+$/, "");
      const res = await fetch(`${base}/reports.json`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("RTDB request failed");
      return "firebase";
    }

    return "local";
  }

  function findModalContainer() {
    return (
      document.getElementById("app-modal-box") ||
      document.querySelector(".modal-box .modal-body, .modal-content, .modal-box")
    );
  }

  function injectReportButton(targetType, targetId, targetTitle) {
    const box = findModalContainer();
    if (!box || box.querySelector(".madar-report-trigger-wrap")) return;

    const wrap = document.createElement("div");
    wrap.className = "madar-report-trigger-wrap";
    wrap.style.cssText = "display:flex;justify-content:flex-end;margin-top:10px;";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "madar-report-btn";
    btn.textContent = "إبلاغ";
    btn.onclick = function () {
      if (wrap.querySelector(".madar-report-box")) return;
      const form = document.createElement("div");
      form.className = "madar-report-box";
      form.innerHTML = `
        <select data-report-reason>
          <option value="محتوى مخالف">محتوى مخالف</option>
          <option value="انتحال أو نسخ">انتحال أو نسخ</option>
          <option value="حرق متعمد غير موسوم">حرق متعمد غير موسوم</option>
          <option value="خطأ في السجل">خطأ في السجل</option>
        </select>
        <textarea rows="2" placeholder="اكتب تفاصيل البلاغ (اختياري)..." data-report-details></textarea>
        <div style="display:flex;gap:8px;justify-content:flex-end;">
          <button type="button" class="truth-tab" data-cancel>إلغاء</button>
          <button type="button" class="truth-tab active" data-send>إرسال البلاغ</button>
        </div>
      `;
      form.querySelector("[data-cancel]").onclick = () => form.remove();
      form.querySelector("[data-send]").onclick = async () => {
        const reason = form.querySelector("[data-report-reason]").value;
        const details = form.querySelector("[data-report-details]").value.trim();
        const user = window.state?.currentUser;
        const payload = {
          id: "rep-" + Date.now(),
          targetType,
          targetId,
          targetTitle,
          reason,
          details,
          reporter: user?.username || user?.email || "guest",
          createdAt: Date.now()
        };
        try {
          const mode = await sendReportToFirebase(payload);
          form.innerHTML = `<div class="fault-box">${mode === "firebase" ? "تم إرسال البلاغ إلى Firebase." : "تم حفظ البلاغ محلياً (أضف بيانات Firebase في patch.js لتفعيله)."}</div>`;
        } catch (_) {
          form.innerHTML = `<div class="fault-box">تعذر الوصول إلى Firebase حالياً، وتم حفظ البلاغ محلياً.</div>`;
        }
      };
      wrap.appendChild(form);
    };

    wrap.appendChild(btn);
    box.appendChild(wrap);
  }

  function renderTruthPanel(mapId, kind, itemId, activeLayer) {
    const box = findModalContainer();
    if (!box) return;
    const map = (window.state?.maps || []).find(m => m.id === mapId);
    const item = map?.[kind]?.find(x => x.id === itemId);
    if (!item) return;

    const layers = item.truthLayers || {
      official: item.desc || item.role || "",
      rumor: item.rumorText || "",
      actual: item.actualTruth || item.hiddenSecret || item.desc || ""
    };
    const text = layers[activeLayer] || layers.official || "لا يوجد نص مسجل في هذه الطبقة.";

    let panel = box.querySelector(".madar-patch-panel");
    if (!panel) {
      panel = document.createElement("div");
      panel.className = "madar-patch-panel";
      box.prepend(panel);
    }

    panel.innerHTML = `
      <div class="truth-tabs">
        <button type="button" class="truth-tab ${activeLayer === "official" ? "active" : ""}" data-layer="official">رسمي</button>
        <button type="button" class="truth-tab ${activeLayer === "rumor" ? "active" : ""}" data-layer="rumor">إشاعة</button>
        <button type="button" class="truth-tab ${activeLayer === "actual" ? "active" : ""}" data-layer="actual">واقع</button>
      </div>
      <div class="fault-box">${text}</div>
    `;

    panel.querySelectorAll("[data-layer]").forEach(btn => {
      btn.onclick = () => renderTruthPanel(mapId, kind, itemId, btn.dataset.layer);
    });

    injectReportButton(kind, itemId, item.name || item.title || itemId);
  }

  function hookApp() {
    if (!window.app) return;

    if (typeof app.openEncycDetails === "function" && !app.__patchEncycV2) {
      const orig = app.openEncycDetails.bind(app);
      app.__patchEncycV2 = true;
      app.openEncycDetails = function (mapId, kind, itemId, layer = "official") {
        const res = orig(mapId, kind, itemId, layer);
        setTimeout(() => renderTruthPanel(mapId, kind, itemId, layer), 40);
        return res;
      };
    }

    if (typeof app.openWorkDetails === "function" && !app.__patchWorkV2) {
      const origWork = app.openWorkDetails.bind(app);
      app.__patchWorkV2 = true;
      app.openWorkDetails = function (kind, id) {
        const res = origWork(kind, id);
        const item = (window.state?.[kind] || []).find(x => x.id === id);
        setTimeout(() => injectReportButton(kind, id, item?.title || id), 40);
        return res;
      };
    }

    window.madarReport = {
      open: injectReportButton,
      send: sendReportToFirebase
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(hookApp, 80));
  } else {
    setTimeout(hookApp, 80);
  }
})();
