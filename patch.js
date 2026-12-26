(function () {
  if (window.__MADAR_PATCH_LOADED__) return;
  window.__MADAR_PATCH_LOADED__ = true;

  // 1. حقن التنسيقات الجديدة بدون لمس style.css
  if (!document.getElementById("madar-patch-style")) {
    const st = document.createElement("style");
    st.id = "madar-patch-style";
    st.textContent = `
      .truth-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
      .truth-tab{padding:6px 12px;border-radius:999px;border:1px solid var(--border-color);background:var(--bg-card);color:var(--text-muted);font-family:inherit;font-size:.82rem;font-weight:700;cursor:pointer}
      .truth-tab.active{background:var(--accent);color:var(--bg-main);border-color:var(--accent)}
      .fault-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin-top:10px}
      .fault-box{background:var(--bg-card);border:1px solid var(--border-color);border-inline-start:3px solid var(--accent);border-radius:12px;padding:12px}
      .fault-box.scar{border-inline-start-color:#991b1b}
      .spoiler-lock-card{background:var(--bg-elevated);border:1px dashed var(--accent);border-radius:14px;padding:14px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
      .continuity-alert{background:rgba(185,28,28,.08);border:1px solid rgba(185,28,28,.45);color:var(--text-main);border-radius:12px;padding:10px 14px;font-size:.86rem;margin-bottom:10px}
    `;
    document.head.appendChild(st);
  }

  function runSafePatch() {
    if (typeof window.state === "undefined" || typeof window.app === "undefined") return;

    // 2. ترقية آمنة للحقول الجديدة فقط (بدون حذف أو تصفير أي شيء)
    (state.maps || []).forEach(m => {
      m.pins = Array.isArray(m.pins) ? m.pins : [];
      m.characters = Array.isArray(m.characters) ? m.characters : [];
      m.events = Array.isArray(m.events) ? m.events : [];
      m.cities = Array.isArray(m.cities) ? m.cities : [];
      m.changelog = Array.isArray(m.changelog) ? m.changelog : [];
    });

    // 3. تغليف آمن لدالة تفاصيل الموسوعة لإضافة طبقات الحقيقة وتنبيهات التناقض
    if (typeof app.openEncycDetails === "function" && !app.__patchEncycDone) {
      const orig = app.openEncycDetails.bind(app);
      app.__patchEncycDone = true;
      app.openEncycDetails = function (mapId, kind, itemId, layer = "official") {
        orig(mapId, kind, itemId);
        const map = (state.maps || []).find(m => m.id === mapId);
        const item = map?.[kind]?.find(x => x.id === itemId);
        const box = document.getElementById("app-modal-box");
        if (!map || !item || !box || (kind !== "events" && kind !== "characters")) return;

        const layers = item.truthLayers || {
          official: item.desc || item.role || "",
          rumor: item.rumorText || "",
          actual: item.actualTruth || item.hiddenSecret || item.desc || ""
        };
        const text = layers[layer] || layers.official || "—";

        const wrap = document.createElement("div");
        wrap.style.marginBottom = "12px";
        wrap.innerHTML = `
          <div class="truth-tabs">
            <button type="button" class="truth-tab ${layer === "official" ? "active" : ""}" onclick="app.openEncycDetails('${mapId}','${kind}','${itemId}','official')">رسمي</button>
            <button type="button" class="truth-tab ${layer === "rumor" ? "active" : ""}" onclick="app.openEncycDetails('${mapId}','${kind}','${itemId}','rumor')">إشاعة</button>
            <button type="button" class="truth-tab ${layer === "actual" ? "active" : ""}" onclick="app.openEncycDetails('${mapId}','${kind}','${itemId}','actual')">واقع</button>
          </div>
          <div class="fault-box">${text}</div>
        `;
        box.prepend(wrap);
      };
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(runSafePatch, 50));
  } else {
    setTimeout(runSafePatch, 50);
  }
})();
