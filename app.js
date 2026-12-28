/**
 * Core rendering & state management engine for the Data Science Digital Portfolio.
 */
(function (global) {
  const STORAGE_KEY = "ds_portfolio_data_v1";
  const THEME_KEY = "ds_portfolio_theme";

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeUrl(url) {
    if (!url) return "";
    const trimmed = String(url).trim();
    if (
      trimmed.startsWith("data:image/") ||
      trimmed.startsWith("data:application/pdf") ||
      trimmed.startsWith("data:application/msword") ||
      trimmed.startsWith("data:application/vnd.openxmlformats-officedocument.wordprocessingml.document")
    ) {
      return trimmed;
    }
    if (/^(https?:\/\/|assets\/|\.\/|\.\.\/)/i.test(trimmed)) {
      return trimmed;
    }
    return "";
  }

  function mergeDeep(base, override) {
    if (!override || typeof override !== "object") return base;
    const out = Array.isArray(base) ? [...base] : { ...base };
    for (const key of Object.keys(override)) {
      if (Array.isArray(override[key])) {
        out[key] = deepClone(override[key]);
      } else if (
        override[key] &&
        typeof override[key] === "object" &&
        base[key] &&
        typeof base[key] === "object" &&
        !Array.isArray(base[key])
      ) {
        out[key] = mergeDeep(base[key], override[key]);
      } else if (override[key] !== undefined) {
        out[key] = override[key];
      }
    }
    return out;
  }

  function getPortfolioData() {
    const base = deepClone(global.DEFAULT_PORTFOLIO_DATA || {});
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const saved = JSON.parse(raw);
      return mergeDeep(base, saved);
    } catch (e) {
      console.warn("Could not read saved portfolio data:", e);
      return base;
    }
  }

  function savePortfolioData(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      console.error("Failed to save to localStorage:", e);
      alert("Dung lượng lưu trữ trình duyệt đã đầy (thường giới hạn ~5MB). Với ảnh lớn hoặc PDF/Video nặng, bạn hãy chép file vào thư mục assets/bai-X/ rồi nhập đường dẫn dạng assets/bai-X/ten-file.pdf nhé!");
      return false;
    }
  }

  function resetPortfolioData() {
    localStorage.removeItem(STORAGE_KEY);
  }

  function exportPortfolioDataJS(data) {
    const content = `/**
 * Dữ liệu trung tâm của Portfolio Kỹ năng số - Ngành Khoa học dữ liệu.
 * File này được xuất từ trang Quản lý & Đẩy tài liệu (quan-ly.html).
 * Chép đè file này vào đường dẫn js/portfolio-data.js để lưu vĩnh viễn và đưa lên web.
 */
window.DEFAULT_PORTFOLIO_DATA = ${JSON.stringify(data, null, 2)};\n`;
    const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio-data.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function showToast(message) {
    let toast = document.getElementById("app-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "app-toast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  /* Theme */
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const prefersDark = global.matchMedia && global.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
    updateThemeIcon();
  }

  function updateThemeIcon() {
    const btn = document.getElementById("theme-toggle-btn");
    if (!btn) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.title = isDark ? "Chuyển sang giao diện Sáng" : "Chuyển sang giao diện Tối";
    btn.innerHTML = isDark
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  }

  /* Shared Header & Footer */
  function renderNavbar(activePage) {
    const data = getPortfolioData();
    const initials = (data.profile.fullName || "DS")
      .trim()
      .split(/\s+/)
      .slice(-2)
      .map((w) => w[0]?.toUpperCase() || "")
      .join("");

    const navEl = document.getElementById("site-navbar");
    if (!navEl) return;

    navEl.innerHTML = `
      <header class="navbar">
        <div class="container navbar-inner">
          <a href="index.html" class="brand">
            <div class="brand-mark">${escapeHtml(initials || "DS")}</div>
            <div>
              <span>${escapeHtml(data.profile.fullName || "Portfolio Cá Nhân")}</span>
              <span class="brand-sub">Portfolio Kỹ năng số • Khoa học dữ liệu</span>
            </div>
          </a>

          <nav class="nav-links" id="nav-links">
            <a href="index.html" class="nav-link ${activePage === "home" ? "active" : ""}">Giới thiệu</a>
            <a href="du-an.html" class="nav-link ${activePage === "projects" ? "active" : ""}">Dự án (6 Bài)</a>
            <a href="tong-ket.html" class="nav-link ${activePage === "summary" ? "active" : ""}">Tổng kết</a>
            <a href="quan-ly.html" class="nav-link ${activePage === "manage" ? "active" : ""}">Đẩy tài liệu</a>
          </nav>

          <div class="nav-actions">
            <a href="quan-ly.html" class="btn btn-primary btn-sm">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              <span>Đẩy tài liệu</span>
            </a>
            <button id="theme-toggle-btn" class="icon-btn" type="button" aria-label="Đổi giao diện"></button>
            <button id="mobile-menu-btn" class="icon-btn mobile-menu-btn" type="button" aria-label="Mở menu">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
          </div>
        </div>
      </header>
    `;

    updateThemeIcon();
    document.getElementById("theme-toggle-btn")?.addEventListener("click", toggleTheme);
    document.getElementById("mobile-menu-btn")?.addEventListener("click", () => {
      document.getElementById("nav-links")?.classList.toggle("open");
    });
  }

  function renderFooter() {
    const data = getPortfolioData();
    const footerEl = document.getElementById("site-footer");
    if (!footerEl) return;

    footerEl.innerHTML = `
      <footer class="footer">
        <div class="container footer-inner">
          <div>
            <strong>${escapeHtml(data.profile.fullName)}</strong> — Portfolio Kỹ năng số (${escapeHtml(data.profile.major)})
          </div>
          <div style="display:flex; gap:14px; flex-wrap:wrap;">
            <a href="index.html">Trang Giới thiệu</a>
            <a href="du-an.html">Trang Dự án</a>
            <a href="tong-ket.html">Trang Tổng kết</a>
            <a href="quan-ly.html">Quản lý &amp; Đẩy tài liệu</a>
          </div>
        </div>
      </footer>
    `;
  }

  /* SVG Radar Chart */
  function renderCompetencyRadar(containerId, competencies) {
    const container = document.getElementById(containerId);
    if (!container || !competencies || !competencies.length) return;

    const size = 340;
    const cx = size / 2;
    const cy = size / 2;
    const maxR = 110;
    const n = competencies.length;

    function getPoint(idx, ratio) {
      const angle = (Math.PI * 2 * idx) / n - Math.PI / 2;
      return {
        x: cx + Math.cos(angle) * maxR * ratio,
        y: cy + Math.sin(angle) * maxR * ratio,
        angle
      };
    }

    const rings = [0.25, 0.5, 0.75, 1].map((r) => {
      const pts = competencies.map((_, i) => {
        const p = getPoint(i, r);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      }).join(" ");
      return `<polygon points="${pts}" fill="none" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="${r < 1 ? "3 3" : "none"}" />`;
    }).join("");

    const axes = competencies.map((_, i) => {
      const p = getPoint(i, 1);
      return `<line x1="${cx}" y1="${cy}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="var(--border-strong)" stroke-width="1" />`;
    }).join("");

    const dataPts = competencies.map((c, i) => {
      const ratio = Math.max(0.1, Math.min(1, (c.score || 80) / 100));
      const p = getPoint(i, ratio);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    }).join(" ");

    const dots = competencies.map((c, i) => {
      const ratio = Math.max(0.1, Math.min(1, (c.score || 80) / 100));
      const p = getPoint(i, ratio);
      return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="var(--primary)" stroke="#fff" stroke-width="2"><title>${escapeHtml(c.label)}: ${c.score}%</title></circle>`;
    }).join("");

    const labels = competencies.map((c, i) => {
      const p = getPoint(i, 1.24);
      let anchor = "middle";
      if (Math.cos(p.angle) > 0.25) anchor = "start";
      else if (Math.cos(p.angle) < -0.25) anchor = "end";
      return `<text x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" text-anchor="${anchor}" dominant-baseline="middle" fill="var(--text-secondary)" font-size="11" font-weight="600">${escapeHtml(c.label)}</text>`;
    }).join("");

    container.innerHTML = `
      <svg viewBox="-30 -10 ${size + 60} ${size + 20}" style="width:100%; max-width:390px; margin:0 auto; display:block;">
        ${rings}
        ${axes}
        <polygon points="${dataPts}" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2.5" />
        ${dots}
        ${labels}
      </svg>
    `;
  }

  /* Query highlighting helper for Bài 2 */
  function highlightOperators(queryStr) {
    const safe = escapeHtml(queryStr);
    return safe.replace(
      /\b(AND|OR|NOT)\b|(site:|filetype:|intitle:)/g,
      (m) => `<span class="op-highlight">${m}</span>`
    );
  }

  /* Extract YouTube embed URL */
  function getYoutubeEmbed(url) {
    const match = String(url || "").match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{6,})/);
    return match ? `https://www.youtube.com/embed/${match[1]}` : null;
  }

  /* Specialized interactive showcase per exercise */
  function renderSpecializedShowcase(ex) {
    const sp = ex.special || {};
    if (ex.id === 1) {
      const partsHtml = (sp.namingParts || []).map((p) => `
        <div class="formula-part">
          <code>${escapeHtml(p.token)}</code>
          <span style="color:var(--text-secondary);">${escapeHtml(p.meaning)}</span>
        </div>
      `).join("");

      return `
        <div class="showcase-panel">
          <div class="showcase-title">
            <span>Cấu trúc thư mục tối ưu &amp; Quy tắc đặt tên tệp</span>
            <span class="badge badge-primary">Chuẩn hóa hệ thống</span>
          </div>
          <pre class="tree-viewer">${escapeHtml(sp.folderTree || "")}</pre>
          <div style="margin-top:16px;">
            <strong style="font-size:0.9rem;">Quy tắc đặt tên tệp chuẩn:</strong>
            <code class="badge badge-accent" style="margin-left:8px;">${escapeHtml(sp.exampleFile || "YYYYMMDD_MaMon_NoiDung_v01.pdf")}</code>
            <div class="naming-formula">${partsHtml}</div>
          </div>
        </div>
      `;
    }

    if (ex.id === 2) {
      const queriesHtml = (sp.queries || []).map((q) => `
        <div style="margin-bottom:14px;">
          <div style="font-size:0.86rem; font-weight:600; margin-bottom:6px;">${escapeHtml(q.label)}</div>
          <div class="query-card">${highlightOperators(q.query)}</div>
          <div style="font-size:0.83rem; color:var(--text-secondary);">${escapeHtml(q.note)}</div>
        </div>
      `).join("");

      const rowsHtml = (sp.craapSources || []).map((r) => `
        <tr>
          <td><strong>${escapeHtml(r.source)}</strong></td>
          <td>${escapeHtml(r.currency)}</td>
          <td>${escapeHtml(r.relevance)}</td>
          <td>${escapeHtml(r.authority)}</td>
          <td>${escapeHtml(r.accuracy)}</td>
          <td>${escapeHtml(r.purpose)}</td>
          <td><span class="badge badge-emerald">${escapeHtml(r.total)}</span></td>
        </tr>
      `).join("");

      return `
        <div class="showcase-panel">
          <div class="showcase-title">
            <span>Kết quả tìm kiếm nâng cao &amp; Bảng đánh giá nguồn tin (CRAAP)</span>
            <span class="badge badge-accent">Thẩm định học thuật</span>
          </div>
          ${queriesHtml}
          <div class="table-wrap" style="margin-top:16px;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Nguồn tài liệu</th>
                  <th>Currency</th>
                  <th>Relevance</th>
                  <th>Authority</th>
                  <th>Accuracy</th>
                  <th>Purpose</th>
                  <th>Tổng đánh giá</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        </div>
      `;
    }

    if (ex.id === 3) {
      return `
        <div class="showcase-panel">
          <div class="showcase-title">
            <span>So sánh Prompt ban đầu và Prompt cải tiến (Khung RCTFC)</span>
            <span class="badge badge-primary">Before vs After</span>
          </div>
          <div class="prompt-compare">
            <div class="prompt-col">
              <span class="badge badge-rose">Prompt ban đầu (Sơ khai)</span>
              <div class="prompt-box">${escapeHtml(sp.beforePrompt || "")}</div>
              <strong style="font-size:0.82rem; color:var(--text-muted);">Nhận xét đầu ra AI:</strong>
              <p style="font-size:0.88rem; color:var(--text-secondary); margin:6px 0 0;">${escapeHtml(sp.beforeOutput || "")}</p>
            </div>
            <div class="prompt-col improved">
              <span class="badge badge-emerald">Prompt cải tiến (Vai trò + Ngữ cảnh + Định dạng + Ràng buộc)</span>
              <div class="prompt-box">${escapeHtml(sp.afterPrompt || "")}</div>
              <strong style="font-size:0.82rem; color:var(--accent);">Kết quả đầu ra cải thiện:</strong>
              <p style="font-size:0.88rem; color:var(--text-secondary); margin:6px 0 0;">${escapeHtml(sp.afterOutput || "")}</p>
            </div>
          </div>
        </div>
      `;
    }

    if (ex.id === 4) {
      const toolsHtml = (sp.tools || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");
      const rulesHtml = (sp.workflowRules || []).map((r) => `<li>${escapeHtml(r)}</li>`).join("");
      const k = sp.kanban || { todo: [], doing: [], done: [] };
      const col = (title, items, badgeClass) => `
        <div class="kanban-col">
          <h5><span class="badge ${badgeClass}">${escapeHtml(title)}</span></h5>
          ${(items || []).map((it) => `<div class="kanban-item">${escapeHtml(it)}</div>`).join("")}
        </div>
      `;

      return `
        <div class="showcase-panel">
          <div class="showcase-title">
            <span>Hệ thống công cụ &amp; Quy trình phối hợp nhóm trực tuyến</span>
            <span class="badge badge-accent">Agile / Kanban</span>
          </div>
          <div class="tag-list" style="margin-bottom:14px;">${toolsHtml}</div>
          <ul style="margin:0 0 16px; padding-left:18px; font-size:0.9rem; color:var(--text-secondary);">${rulesHtml}</ul>
          <div class="kanban-grid">
            ${col("Cần làm (To Do)", k.todo, "badge-neutral")}
            ${col("Đang làm (In Progress)", k.doing, "badge-amber")}
            ${col("Hoàn thành (Done)", k.done, "badge-emerald")}
          </div>
        </div>
      `;
    }

    if (ex.id === 5) {
      return `
        <div class="showcase-panel">
          <div class="showcase-title">
            <span>Thông tin sản phẩm nội dung số &amp; Quy trình đồng sáng tạo với AI</span>
            <span class="badge badge-primary">Generative AI</span>
          </div>
          <div class="grid-3">
            <div class="meta-box" style="margin:0;">
              <h4>Loại sản phẩm</h4>
              <p>${escapeHtml(sp.productType || "")}</p>
            </div>
            <div class="meta-box accent" style="margin:0;">
              <h4>Công cụ AI hỗ trợ</h4>
              <p>${escapeHtml(sp.aiToolsUsed || "")}</p>
            </div>
            <div class="meta-box" style="margin:0; border-left-color:var(--emerald);">
              <h4>Kiểm soát của con người</h4>
              <p>${escapeHtml(sp.humanInTheLoop || "")}</p>
            </div>
          </div>
        </div>
      `;
    }

    if (ex.id === 6) {
      const charterHtml = (sp.charter || []).map((item) => `
        <div class="charter-card">
          <h5>${escapeHtml(item.title)}</h5>
          <p>${escapeHtml(item.desc)}</p>
        </div>
      `).join("");
      const refsHtml = (sp.references || []).map((r) => `<li>${escapeHtml(r)}</li>`).join("");

      return `
        <div class="showcase-panel">
          <div class="showcase-title">
            <span>Bộ nguyên tắc cá nhân về sử dụng AI có trách nhiệm</span>
            <span class="badge badge-emerald">Cam kết liêm chính</span>
          </div>
          <div class="charter-grid">${charterHtml}</div>
          <div style="margin-top:16px; padding:14px; background:var(--bg-elevated); border-radius:var(--radius-sm); border:1px solid var(--border);">
            <strong style="font-size:0.86rem;">Nguồn nghiên cứu &amp; Tài liệu tham khảo:</strong>
            <ul style="margin:6px 0 0; padding-left:18px; font-size:0.86rem; color:var(--text-secondary);">${refsHtml}</ul>
          </div>
        </div>
      `;
    }

    return "";
  }

  /* Attachment Card Renderer */
  function renderAttachmentCard(att, exId, idx) {
    const safeUrl = sanitizeUrl(att.url);
    const ytEmbed = getYoutubeEmbed(safeUrl);
    const typeLabelMap = {
      image: "Hình ảnh minh họa",
      pdf: "Tài liệu PDF",
      word: "Tài liệu Word",
      video: "Video sản phẩm",
      link: "Liên kết trực tuyến"
    };
    const label = typeLabelMap[att.type] || "Minh chứng";

    let previewHtml = "";
    if (att.type === "image" && safeUrl) {
      previewHtml = `<img src="${escapeHtml(safeUrl)}" alt="${escapeHtml(att.title)}" loading="lazy" />`;
    } else if (ytEmbed) {
      previewHtml = `
        <div style="display:grid; place-items:center; text-align:center; padding:12px;">
          <span class="badge badge-rose" style="margin-bottom:6px;">▶ Video YouTube</span>
          <small style="color:var(--text-secondary);">Nhấn để phát video</small>
        </div>
      `;
    } else if (att.type === "video" && safeUrl) {
      previewHtml = `
        <div style="display:grid; place-items:center; text-align:center; padding:12px;">
          <span class="badge badge-primary" style="margin-bottom:6px;">▶ Video MP4</span>
          <small style="color:var(--text-secondary);">Nhấn để xem trình phát</small>
        </div>
      `;
    } else if (att.type === "pdf") {
      previewHtml = `
        <div style="display:grid; place-items:center; text-align:center; padding:12px;">
          <span class="badge badge-amber" style="margin-bottom:6px;">📄 Tài liệu PDF</span>
          <small style="color:var(--text-secondary);">Nhấn để xem trước hoặc mở tệp</small>
        </div>
      `;
    } else if (att.type === "word") {
      previewHtml = `
        <div style="display:grid; place-items:center; text-align:center; padding:12px;">
          <span class="badge badge-primary" style="margin-bottom:6px;">📝 Tài liệu Word (.doc/.docx)</span>
          <small style="color:var(--text-secondary);">Nhấn để tải về hoặc xem chi tiết</small>
        </div>
      `;
    } else {
      previewHtml = `
        <div style="display:grid; place-items:center; text-align:center; padding:12px;">
          <span class="badge badge-accent" style="margin-bottom:6px;">🔗 Liên kết sản phẩm</span>
          <small style="color:var(--text-secondary);">Mở trong tab mới</small>
        </div>
      `;
    }

    const downloadName = att.fileName || (att.type === "word" ? "tai-lieu.docx" : "");
    const actionBtnHtml = safeUrl
      ? att.type === "word"
        ? `<a href="${escapeHtml(safeUrl)}" download="${escapeHtml(downloadName)}" class="btn btn-secondary btn-sm" style="flex:1;">Tải file Word</a>`
        : `<a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" style="flex:1;">Mở tệp / Link</a>`
      : "";

    return `
      <div class="attachment-card">
        <div class="attachment-preview" data-ex-id="${exId}" data-att-idx="${idx}">
          ${previewHtml}
        </div>
        <div class="attachment-body">
          <span class="badge badge-neutral" style="align-self:flex-start;">${escapeHtml(label)}</span>
          <strong>${escapeHtml(att.title || "Minh chứng bài tập")}</strong>
          ${att.description ? `<small>${escapeHtml(att.description)}</small>` : ""}
          <div style="margin-top:auto; padding-top:8px; display:flex; gap:8px;">
            ${actionBtnHtml}
          </div>
        </div>
      </div>
    `;
  }

  function renderAttachmentsSection(ex) {
    const atts = ex.attachments || [];
    if (!atts.length) {
      return `
        <div class="attachments-section">
          <div class="attachments-header">
            <h4 style="margin:0;">Sản phẩm &amp; Minh chứng đính kèm (Ảnh chụp, PDF, Word, Video, Link)</h4>
            <a href="quan-ly.html?bai=${ex.id}" class="btn btn-primary btn-sm">+ Đẩy tài liệu Bài ${ex.id}</a>
          </div>
          <div class="empty-evidence">
            <p>Chưa có tệp minh chứng nào được tải lên cho <strong>${escapeHtml(ex.code)}</strong>. Bạn có thể bấm nút bên trên để tải ảnh chụp màn hình, file PDF, Word (.doc/.docx), video hoặc gắn đường link bài làm thật của mình.</p>
            <a href="quan-ly.html?bai=${ex.id}" class="btn btn-secondary btn-sm">Mở trình đẩy tài liệu</a>
          </div>
        </div>
      `;
    }

    return `
      <div class="attachments-section">
        <div class="attachments-header">
          <h4 style="margin:0;">Sản phẩm &amp; Minh chứng đính kèm (${atts.length})</h4>
          <a href="quan-ly.html?bai=${ex.id}" class="btn btn-ghost btn-sm">Chỉnh sửa / Thêm minh chứng</a>
        </div>
        <div class="attachments-grid">
          ${atts.map((att, idx) => renderAttachmentCard(att, ex.id, idx)).join("")}
        </div>
      </div>
    `;
  }

  function renderExerciseBlock(ex, showFullPageLink) {
    return `
      <article class="exercise-block" id="bai-${ex.id}">
        <div class="exercise-block-header">
          <div>
            <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
              <span class="badge badge-primary">${escapeHtml(ex.code)}</span>
              <span class="badge badge-neutral">${escapeHtml(ex.moduleRef)}</span>
              <span class="badge badge-accent">${escapeHtml(ex.badge)}</span>
            </div>
            <h2>${escapeHtml(ex.title)}</h2>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            ${showFullPageLink ? `<a href="bai-tap.html?bai=${ex.id}" class="btn btn-secondary btn-sm">Xem trang riêng ↗</a>` : ""}
            <a href="quan-ly.html?bai=${ex.id}" class="btn btn-ghost btn-sm">Cập nhật bài này</a>
          </div>
        </div>

        <div class="exercise-meta-grid">
          <div class="meta-box">
            <h4>Mục tiêu bài tập</h4>
            <p>${escapeHtml(ex.objective)}</p>
          </div>
          <div class="meta-box accent">
            <h4>Tóm tắt quá trình thực hiện</h4>
            <p>${escapeHtml(ex.processSummary)}</p>
          </div>
        </div>

        ${renderSpecializedShowcase(ex)}
        ${renderAttachmentsSection(ex)}
      </article>
    `;
  }

  /* Lightbox Modal */
  function ensureLightboxModal() {
    let modal = document.getElementById("lightbox-modal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "lightbox-modal";
    modal.className = "modal-backdrop";
    modal.innerHTML = `
      <div class="modal-content">
        <div class="modal-head">
          <strong id="lightbox-title">Xem trước tài liệu</strong>
          <button type="button" class="icon-btn" id="lightbox-close" aria-label="Đóng">✕</button>
        </div>
        <div class="modal-body" id="lightbox-body"></div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
    document.getElementById("lightbox-close").addEventListener("click", () => {
      modal.classList.remove("open");
      document.getElementById("lightbox-body").innerHTML = "";
    });
    return modal;
  }

  function bindAttachmentPreviews(data) {
    document.querySelectorAll(".attachment-preview").forEach((el) => {
      el.addEventListener("click", () => {
        const exId = Number(el.getAttribute("data-ex-id"));
        const idx = Number(el.getAttribute("data-att-idx"));
        const ex = (data.exercises || []).find((x) => x.id === exId);
        const att = ex?.attachments?.[idx];
        if (!att) return;
        const safeUrl = sanitizeUrl(att.url);
        if (!safeUrl) return;

        const yt = getYoutubeEmbed(safeUrl);
        if (att.type === "link" && !yt) {
          global.open(safeUrl, "_blank", "noopener,noreferrer");
          return;
        }

        const modal = ensureLightboxModal();
        document.getElementById("lightbox-title").textContent = att.title || "Xem trước minh chứng";
        const body = document.getElementById("lightbox-body");
        if (att.type === "image") {
          body.innerHTML = `<img src="${escapeHtml(safeUrl)}" alt="${escapeHtml(att.title)}" />`;
        } else if (yt) {
          body.innerHTML = `<iframe src="${escapeHtml(yt)}" allowfullscreen></iframe>`;
        } else if (att.type === "video") {
          body.innerHTML = `<video src="${escapeHtml(safeUrl)}" controls style="width:100%; max-height:70vh; border-radius:8px;"></video>`;
        } else if (att.type === "pdf") {
          body.innerHTML = `<iframe src="${escapeHtml(safeUrl)}"></iframe>`;
        } else if (att.type === "word") {
          const dlName = att.fileName || "tai-lieu.docx";
          const isDirectWordHttp = /^https?:\/\/.+\.(docx?)(\?.*)?$/i.test(safeUrl);
          const officeViewer = isDirectWordHttp
            ? `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(safeUrl)}`
            : "";
          body.innerHTML = officeViewer
            ? `<div style="width:100%; display:grid; gap:12px;">
                 <iframe src="${escapeHtml(officeViewer)}"></iframe>
                 <div style="text-align:center;">
                   <a href="${escapeHtml(safeUrl)}" download="${escapeHtml(dlName)}" class="btn btn-primary btn-sm">⬇ Tải file Word về máy</a>
                 </div>
               </div>`
            : `<div style="text-align:center; padding:24px; max-width:480px;">
                 <div style="font-size:2.4rem; margin-bottom:10px;">📝</div>
                 <h3 style="margin:0 0 8px;">${escapeHtml(att.title || dlName)}</h3>
                 <p style="color:var(--text-secondary); font-size:0.92rem; margin:0 0 18px;">
                   Trình duyệt không hỗ trợ hiển thị trực tiếp tệp Word (.doc/.docx) ngoại tuyến. Hãy bấm nút bên dưới để tải tệp về mở bằng Microsoft Word hoặc Google Docs.
                 </p>
                 <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
                   <a href="${escapeHtml(safeUrl)}" download="${escapeHtml(dlName)}" class="btn btn-primary">⬇ Tải file Word về máy</a>
                   ${/^https?:\/\//i.test(safeUrl) ? `<a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Mở liên kết gốc</a>` : ""}
                 </div>
               </div>`;
        } else {
          global.open(safeUrl, "_blank", "noopener,noreferrer");
          return;
        }
        modal.classList.add("open");
      });
    });
  }

  initTheme();

  global.PortfolioApp = {
    getPortfolioData,
    savePortfolioData,
    resetPortfolioData,
    exportPortfolioDataJS,
    renderNavbar,
    renderFooter,
    renderCompetencyRadar,
    renderExerciseBlock,
    bindAttachmentPreviews,
    escapeHtml,
    sanitizeUrl,
    showToast
  };
})(window);
