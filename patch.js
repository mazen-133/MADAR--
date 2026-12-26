(function () {
  if (window.__MADAR_PATCH_FINAL__) return;
  window.__MADAR_PATCH_FINAL__ = true;

  // ضع بيانات مشروع Firebase هنا لتفعيل الإرسال المباشر (اتركها فارغة للحفظ المحلي الآمن)
  const FIREBASE_CONFIG = {
    apiKey: "",
    projectId: "",
    databaseURL: ""
  };

  // 1. حقن الأنماط المتوافقة مع متغيرات الثيم الثلاثة في style.css
  if (!document.getElementById("madar-patch-style")) {
    const style = document.createElement("style");
    style.id = "madar-patch-style";
    style.textContent = `
      .madar-layer-box{margin:10px 0 14px;padding:12px;border-radius:12px;background:var(--bg-card);border:1px solid var(--border-color)}
      .madar-layer-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}
      .madar-layer-tab{padding:5px 12px;border-radius:999px;border:1px solid var(--border-color);background:var(--bg-main);color:var(--text-muted);font-family:inherit;font-size:.82rem;font-weight:700;cursor:pointer}
      .madar-layer-tab.active{background:var(--accent);color:var(--bg-main);border-color:var(--accent)}
      .madar-layer-text{padding:10px 12px;border-radius:10px;background:var(--bg-main);border:1px solid var(--border-color);border-inline-start:3px solid var(--accent);font-size:.94rem;line-height:1.8}
      .madar-alert{margin-bottom:8px;padding:9px 12px;border-radius:10px;background:rgba(185,28,28,.09);border:1px solid rgba(185,28,28,.45);color:var(--text-main);font-size:.85rem;font-weight:700}
      .madar-report-row{display:flex;justify-content:flex-end;margin-top:10px}
      .madar-report-form{display:flex;flex-direction:column;gap:8px;margin-top:10px;padding:12px;border-radius:12px;background:var(--bg-card);border:1px solid var(--border-color)}
      .madar-report-form select,.madar-report-form textarea{width:100%;padding:9px 11px;border-radius:10px;border:1px solid var(--border-color);background:var(--bg-main);color:var(--text-main);font-family:inherit;font-size:15px}
    `;
    document.head.appendChild(style);
  }

  // 2. إرسال البلاغ إلى Firebase + حفظه في state.reports و localStorage
  async function dispatchReport(report) {
    if (window.state) {
      state.reports = Array.isArray(state.reports) ? state.reports : [];
      state.reports.unshift(report);
      if (typeof saveAllState === "function") saveAllState();
    } else {
      try {
        const arr = JSON.parse(localStorage.getItem("madar_reports") || "[]");
        arr.unshift(report);
        localStorage.setItem("madar_reports", JSON.stringify(arr));
      } catch (_) {}
    }

    if (FIREBASE_CONFIG.projectId && FIREBASE_CONFIG.apiKey) {
      const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(FIREBASE_CONFIG.projectId)}/databases/(default)/documents/reports?key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: {
            kind: { stringValue: String(report.kind || "") },
            targetId: { stringValue: String(report.targetId || "") },
            title: { stringValue: String(report.title || "") },
            reason: { stringValue: String(report.reason || "") },
            details: { stringValue: String(report.details || "") },
            reporter: { stringValue: String(report.reporter || "guest") },
            createdAt: { integerValue: String(report.createdAt || Date.now()) }
          }
        })
      });
      if (!res.ok) throw new Error("Firestore failed");
      return "firebase";
    }

    if (FIREBASE_CONFIG.databaseURL) {
      const base = FIREBASE_CONFIG.databaseURL.replace(/\/+$/, "");
      const res = await fetch(`${base}/reports.json`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(report)
      });
      if (!res.ok) throw new Error("RTDB failed");
      return "firebase";
    }

    return "local";
  }

  // 3. فحص التناقض والاحتكاك داخل نفس الخريطة
  function getContinuityAlerts(map, item, kind) {
    const alerts = [];
    if (!map || !item) return alerts;

    if (kind === "events") {
      const deadNames = new Set(
        (map.characters || [])
          .filter(c => c.status === "متوفى")
          .map(c => (c.name || "").trim())
          .filter(Boolean)
      );
      [item.crownedPerson, item.partnerA, item.partnerB, item.winner]
        .map(v => (v || "").trim())
        .filter(Boolean)
        .forEach(name => {
          if (deadNames.has(name)) {
            alerts.push(`تنبيه تسلسل: «${name}» مسجّل كمتوفى في سجل العالم.`);
          }
        });
    }

    if (kind === "characters" && item.status === "متوفى" && !item.hiddenSecret && !item.regretDecision) {
      alerts.push("ملاحظة بناء: شخصية متوفاة بدون سر خفي أو قرار ندم مسجّل.");
    }

    return alerts;
  }

  // 4. حقن لوحة الطبقات + زر الإبلاغ داخل #app-modal-box
  function enhanceEncycModal(mapId, kind, itemId, activeLayer) {
    const box = document.getElementById("app-modal-box");
    const map = (window.state?.maps || []).find(m => m.id === mapId);
    const item = map?.[kind]?.find(x => x.id === itemId);
    if (!box || !map || !item) return;

    const alerts = getContinuityAlerts(map, item, kind);
    const layers = item.truthLayers || {
      official: item.desc || item.role || "",
      rumor: item.rumorText || "لا توجد شائعات متداولة لهذا السجل.",
      actual: item.actualTruth || item.hiddenSecret || item.desc || "لم يُكشف الواقع الخفي بعد."
    };
    const currentText = layers[activeLayer] || layers.official || "—";

    const panel = document.createElement("div");
    panel.className = "madar-layer-box";
    panel.innerHTML = `
      ${alerts.map(a => `<div class="madar-alert">${a}</div>`).join("")}
      <div class="madar-layer-tabs">
        <button type="button" class="madar-layer-tab ${activeLayer === "official" ? "active" : ""}" data-l="official">رسمي</button>
        <button type="button" class="madar-layer-tab ${activeLayer === "rumor" ? "active" : ""}" data-l="rumor">إشاعة</button>
        <button type="button" class="madar-layer-tab ${activeLayer === "actual" ? "active" : ""}" data-l="actual">واقع</button>
      </div>
      <div class="madar-layer-text">${currentText}</div>
    `;

    panel.querySelectorAll("[data-l]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (typeof app.openEncycDetails === "function") {
          app.openEncycDetails(mapId, kind, itemId, btn.dataset.l);
        }
      });
    });

    box.prepend(panel);

    if (!box.querySelector(".madar-report-row")) {
      const row = document.createElement("div");
      row.className = "madar-report-row";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "action-chip";
      btn.textContent = "إبلاغ";
      btn.addEventListener("click", () => {
        if (row.querySelector(".madar-report-form")) return;
        const form = document.createElement("div");
        form.className = "madar-report-form";
        form.innerHTML = `
          <select data-reason>
            <option value="محتوى مخالف">محتوى مخالف لشروط المنصة</option>
            <option value="انتحال وسرقة">انتحال ملكية فكرية أو سرقة خريطة</option>
            <option value="حرق غير موسوم">حرق أحداث غير موسوم</option>
            <option value="خطأ في السجل">خطأ في السجل أو التسلسل</option>
          </select>
          <textarea rows="2" placeholder="تفاصيل إضافية (اختياري)..." data-details></textarea>
          <div style="display:flex;gap:8px;justify-content:flex-end;">
            <button type="button" class="btn-sm" data-cancel>إلغاء</button>
            <button type="button" class="btn-danger-sm" data-submit>إرسال البلاغ</button>
          </div>
        `;
        form.querySelector("[data-cancel]").onclick = () => form.remove();
        form.querySelector("[data-submit]").onclick = async () => {
          const payload = {
            id: "rep-" + Date.now(),
            kind,
            targetId: itemId,
            title: item.name || item.title || itemId,
            reason: form.querySelector("[data-reason]").value,
            details: form.querySelector("[data-details]").value.trim(),
            reporter: window.state?.currentUser?.username || "guest",
            createdAt: Date.now()
          };
          try {
            const mode = await dispatchReport(payload);
            form.innerHTML = `<div class="madar-layer-text">${mode === "firebase" ? "تم إرسال البلاغ إلى Firebase." : "تم حفظ البلاغ محلياً في السجل."}</div>`;
            if (typeof showToast === "function") showToast("تم تسجيل البلاغ.");
          } catch (_) {
            form.innerHTML = `<div class="madar-layer-text">تعذر إرسال البلاغ لـ Firebase حالياً، وتم حفظه محلياً.</div>`;
          }
        };
        row.appendChild(form);
      });
      row.appendChild(btn);
      box.appendChild(row);
    }
  }

  // 5. ربط آمن بدالة app.openEncycDetails الأصلية
  function installHooks() {
    if (!window.app || typeof app.openEncycDetails !== "function" || app.__madarEncycHooked) return;
    const orig = app.openEncycDetails.bind(app);
    app.__madarEncycHooked = true;

    app.openEncycDetails = function (mapId, kind, itemId, layer = "official") {
      const res = orig(mapId, kind, itemId);
      enhanceEncycModal(mapId, kind, itemId, layer);
      return res;
    };
  }

  installHooks();
  document.addEventListener("DOMContentLoaded", installHooks);
})();
