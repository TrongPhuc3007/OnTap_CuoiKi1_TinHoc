(function () {
  const STORAGE_KEY = "tinHocReview_v1";
  const OLD_SHEET_URL = "https://script.google.com/macros/s/AKfycbyQydCB_8UpxBYprx72bfdzGD7XUP2sItJZyOM9JcxZFGVrrhONexrO8rbb8Z59xP5vLQ/exec";
  const DEFAULT_SHEET_URL = "https://script.google.com/macros/s/AKfycbzUNNrTY6qMDShBbiofcIoSqBYdyCeyl71Pi2V8LQY9TqGkmQCBBPE7Yu4vpMkFXASD6A/exec";
  const EVENT_START_MS = new Date("2026-12-03T00:00:00+07:00").getTime();
  const BAN_START_MS = new Date("2026-12-03T22:38:00+07:00").getTime();
  const $ = (sel) => document.querySelector(sel);

  function parseSheetTimeMs(val) {
    if (!val) return 0;
    const s = String(val).trim();
    if (/^\d{4}-\d{2}-\d{2}/.test(s)) {
      const t = Date.parse(s);
      return isNaN(t) ? 0 : t;
    }
    const dMatch = s.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    if (dMatch) {
      const tMatch = s.match(/(\d{1,2}):(\d{2})(?::(\d{2}))?/);
      const day = parseInt(dMatch[1], 10);
      const mon = parseInt(dMatch[2], 10) - 1;
      const yr = parseInt(dMatch[3], 10);
      const hr = tMatch ? parseInt(tMatch[1], 10) : 0;
      const mn = tMatch ? parseInt(tMatch[2], 10) : 0;
      const sc = tMatch && tMatch[3] ? parseInt(tMatch[3], 10) : 0;
      return new Date(yr, mon, day, hr, mn, sc).getTime();
    }
    const fb = Date.parse(s);
    return isNaN(fb) ? 0 : fb;
  }

  function isOfficialStudent(name, className) {
    const r = (window.CLASS_ROSTERS || {})[className];
    return Boolean(r && r.students.some((s) => s.name === name));
  }

  function isValidSheetRow(r) {
    if (!r || !isOfficialStudent(r.name, r.className)) return false;
    const m = String(r.mode || "");
    if (!/^(Tốc độ (30s|60s)|Luyện tập|Ôn câu sai|Sinh tồn \(3 tim\)|Đúng\/Sai|Thi thử Cuối kì)( \(⚠️ Nghi vấn Tool\/Auto-click(?:: [^)]+)?\))?( \(⚠️ Rời tab \d+ lần\))?$/.test(m)) {
      return false;
    }
    const pts = parseInt(String(r.score).replace(/[^\d]/g, ""), 10) || 0;
    if (r.name === "Nguyễn Duy Quang" && pts >= 50000) return false;
    return true;
  }

  function isCurrentSeasonRow(timeVal) {
    if (Date.now() < EVENT_START_MS) return true;
    return parseSheetTimeMs(timeVal) >= EVENT_START_MS;
  }

  function getSheetUrl() {
    return state.sheetUrl || DEFAULT_SHEET_URL;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  const DEFAULT_TEACHER_HASH = "04fba203997f0b18e06fa5c903fcc13025e03c4446dc9044d706f14ab0aab9b7";

  function sha256(ascii) {
    function rightRotate(v, amount) { return (v >>> amount) | (v << (32 - amount)); }
    const mathPow = Math.pow, maxWord = mathPow(2, 32);
    const hash = [], k = [];
    let primeCounter = 0;
    const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    const bytes = new TextEncoder().encode(ascii);
    const asciiBitLength = bytes.length * 8;
    const padded = new Uint8Array(Math.ceil((bytes.length + 9) / 64) * 64);
    padded.set(bytes);
    padded[bytes.length] = 0x80;
    const view = new DataView(padded.buffer);
    view.setUint32(padded.length - 4, asciiBitLength, false);
    for (let j = 0; j < padded.length; j += 64) {
      const w = new Array(64);
      for (let i = 0; i < 16; i++) w[i] = view.getUint32(j + i * 4, false);
      for (let i = 16; i < 64; i++) {
        const s0 = rightRotate(w[i - 15], 7) ^ rightRotate(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        const s1 = rightRotate(w[i - 2], 17) ^ rightRotate(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }
      let a = hash[0], b = hash[1], c = hash[2], d = hash[3], e = hash[4], f = hash[5], g = hash[6], h = hash[7];
      for (let i = 0; i < 64; i++) {
        const S1 = rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25);
        const ch = (e & f) ^ ((~e) & g);
        const temp1 = (h + S1 + ch + k[i] + w[i]) | 0;
        const S0 = rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + temp1) | 0; d = c; c = b; b = a; a = (temp1 + temp2) | 0;
      }
      hash[0] = (hash[0] + a) | 0; hash[1] = (hash[1] + b) | 0; hash[2] = (hash[2] + c) | 0; hash[3] = (hash[3] + d) | 0;
      hash[4] = (hash[4] + e) | 0; hash[5] = (hash[5] + f) | 0; hash[6] = (hash[6] + g) | 0; hash[7] = (hash[7] + h) | 0;
    }
    return hash.map((v) => (v >>> 0).toString(16).padStart(8, "0")).join("");
  }

  let state = {
    teacherPassHash: DEFAULT_TEACHER_HASH,
    teacherAuthed: false,
    sheetUrl: "",
    logs: [],
    ...loadState()
  };
  if (state.teacherPass) delete state.teacherPass;
  if (state.teacherPassHash === "fb391f678b783b0482a116ddfce109ebcaf20ee6655ee7be5fa355659de32bb3") {
    state.teacherPassHash = DEFAULT_TEACHER_HASH;
  }
  if (state.sheetUrl === OLD_SHEET_URL) state.sheetUrl = DEFAULT_SHEET_URL;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[m]));
  }

  function showDashboard() {
    $("#tv-login").classList.remove("active");
    $("#tv-dashboard").classList.add("active");
    $("#btn-teacher-logout").style.display = "inline-flex";
    renderDashboard();
    fetchCloudLogs();
    fetchMaintenanceStatus();
  }

  let maintEnabled = false;
  let unbansMap = {};
  let adminBansMap = {};
  const BAN_DURATIONS_MS = [5 * 60 * 1000, 30 * 60 * 1000, 24 * 60 * 60 * 1000, 365 * 24 * 60 * 60 * 1000];

  function initManualBanPicker() {
    const clsSel = $("#ban-pick-class");
    const stuSel = $("#ban-pick-student");
    if (!clsSel || !stuSel) return;
    const rosters = window.CLASS_ROSTERS || {};
    if (!clsSel.options.length) {
      Object.keys(rosters).forEach((c) => {
        const opt = document.createElement("option");
        opt.value = c;
        opt.textContent = `Lớp ${c}`;
        clsSel.appendChild(opt);
      });
      const fillStudents = () => {
        const cls = clsSel.value;
        stuSel.innerHTML = (rosters[cls]?.students || [])
          .map((s) => `<option value="${escapeHtml(s.name)}__${escapeHtml(cls)}">${escapeHtml(s.name)}</option>`)
          .join("");
      };
      clsSel.addEventListener("change", fillStudents);
      fillStudents();
    }
  }

  function formatBanRemaining(untilMs) {
    const diff = Math.max(0, untilMs - Date.now());
    const hrs = Math.floor(diff / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    if (hrs >= 48) return "Vĩnh viễn mùa giải";
    if (hrs > 0) return `còn ${hrs}g ${mins}p`;
    return `còn ${mins}p ${secs}s`;
  }

  function renderBanList() {
    initManualBanPicker();
    const box = $("#teacher-bans-list");
    if (!box) return;
    const now = Date.now();
    const agg = {};
    state.logs.forEach((l) => {
      if (!String(l.mode).includes("Tool/Auto-click")) return;
      const key = `${l.name}__${l.className}`;
      const minMs = Math.max(BAN_START_MS, Number(unbansMap[key] || 0));
      const tMs = parseSheetTimeMs(l.time);
      if (tMs < minMs) return;
      if (!agg[key]) agg[key] = { key, name: l.name, className: l.className, count: 0, lastTime: l.time, lastMs: 0 };
      agg[key].count++;
      if (tMs > agg[key].lastMs) {
        agg[key].lastMs = tMs;
        agg[key].lastTime = l.time;
      }
    });
    Object.keys(adminBansMap).forEach((key) => {
      const ab = adminBansMap[key];
      if (!ab || Number(ab.until || 0) <= now) return;
      const parts = key.split("__");
      if (!agg[key]) agg[key] = { key, name: parts[0] || key, className: parts[1] || "", count: 0, lastTime: "Admin khóa", lastMs: now };
      agg[key].adminUntil = Number(ab.until);
    });

    const list = Object.values(agg).map((x) => {
      const autoUntil = x.count > 0 ? x.lastMs + BAN_DURATIONS_MS[Math.min(3, x.count - 1)] : 0;
      x.until = Math.max(autoUntil, x.adminUntil || 0);
      return x;
    }).filter((x) => x.until > now).sort((a, b) => b.until - a.until);

    if (!list.length) {
      box.innerHTML = `<span style="color:#15803d;">🟢 Hiện không có học sinh nào đang bị khóa (hệ thống tự gỡ ban khi hết giờ).</span>`;
      return;
    }
    const levelLabel = (x) => x.adminUntil && (!x.count || x.adminUntil > x.lastMs + BAN_DURATIONS_MS[Math.min(3, x.count - 1)])
      ? "Admin tự ban"
      : (x.count >= 4 ? "Cấp 4+ (Vĩnh viễn)" : x.count === 3 ? "Cấp 3 (24g)" : x.count === 2 ? "Cấp 2 (30p)" : "Cấp 1 (5p)");
    box.innerHTML = list.map((x) => `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:6px 10px; margin-bottom:6px; background:#fef2f2; border:1px solid #fecaca; border-radius:10px; flex-wrap:wrap;">
        <span>🚨 <strong>${escapeHtml(x.name)}</strong> (${escapeHtml(x.className)}) — <strong>${levelLabel(x)}</strong> (${formatBanRemaining(x.until)} • ${escapeHtml(x.lastTime)})</span>
        <button class="btn btn-success btn-sm btn-unban-student" data-key="${escapeHtml(x.key)}">🔓 Gỡ Ban</button>
      </div>
    `).join("");
    box.querySelectorAll(".btn-unban-student").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.key;
        if (!confirm(`Xác nhận GỠ BAN cho ${key.replace("__", " (")})?`)) return;
        const url = getSheetUrl();
        if (!url) return;
        unbansMap[key] = Date.now();
        delete adminBansMap[key];
        renderBanList();
        fetch(url, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain" },
          body: JSON.stringify({ action: "unbanStudent", key })
        }).then(() => {
          alert("🔓 Đã gửi lệnh Gỡ Ban! Học sinh sẽ được mở khóa trong vòng tối đa 10 giây.");
        }).catch(() => {
          alert("⚠️ Lỗi kết nối khi gửi lệnh Gỡ Ban!");
        });
      });
    });
  }

  function renderSuspectsList() {
    const box = $("#teacher-suspects-list");
    if (!box) return;
    const sus = {};
    state.logs.forEach((l) => {
      if (!isCurrentSeasonRow(l.time)) return;
      const key = `${l.name}__${l.className}`;
      if (!sus[key]) sus[key] = { key, name: l.name, className: l.className, toolHits: 0, tabHits: 0, maxScore: 0, fastHigh: false, reasons: new Set() };
      const item = sus[key];
      const m = String(l.mode || "");
      const pts = parseLogScore(l.score);
      const sec = parseFloat(String(l.avgSec || "").replace(/[^\d.]/g, "")) || 0;
      if (m.includes("Tool/Auto-click")) {
        item.toolHits++;
        const rMatch = m.match(/Tool\/Auto-click:\s*([^)]+)/);
        if (rMatch) item.reasons.add(`🚨 ${rMatch[1]}`);
      }
      if (m.includes("Rời tab")) {
        item.tabHits++;
      }
      if (m.startsWith("Tốc độ ") && pts > item.maxScore) item.maxScore = pts;
      if (m.startsWith("Tốc độ ") && pts >= 5000 && sec > 0 && sec < 1.3) {
        item.fastHigh = true;
        item.reasons.add(`⚡ Tốc độ siêu nhanh (${sec}s/câu với ${pts.toLocaleString("vi-VN")}đ)`);
      }
      if (m.startsWith("Tốc độ ") && pts >= 120000) {
        item.reasons.add(`🤖 Điểm 1 lượt cực lớn (${pts.toLocaleString("vi-VN")}đ — cần đối chiếu thực lực)`);
      }
    });
    const flagged = Object.values(sus).filter((x) => {
      if (x.toolHits > 0) x.reasons.add(`🚨 Bị bắt Tool/Auto-click (${x.toolHits} lần)`);
      if (x.tabHits >= 6) x.reasons.add(`🔁 Rời tab quá nhiều (${x.tabHits} lượt)`);
      return x.reasons.size > 0;
    }).sort((a, b) => (b.toolHits * 100 + b.reasons.size * 10 + b.maxScore / 10000) - (a.toolHits * 100 + a.reasons.size * 10 + a.maxScore / 10000));

    if (!flagged.length) {
      box.innerHTML = `<span style="color:#15803d;">🟢 Chưa phát hiện tài khoản nào có dấu hiệu nghi vấn bất thường.</span>`;
      return;
    }
    box.innerHTML = flagged.map((x) => `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:8px 12px; margin-bottom:6px; background:#fff7ed; border:1px solid #fed7aa; border-radius:10px; flex-wrap:wrap;">
        <div>
          <strong>${escapeHtml(x.name)}</strong> (${escapeHtml(x.className)}) — Kỷ lục: <strong>${x.maxScore.toLocaleString("vi-VN")}đ</strong><br/>
          <small style="color:#9a3412;">${Array.from(x.reasons).map(escapeHtml).join(" • ")}</small>
        </div>
        <button class="btn btn-outline btn-sm btn-quick-ban-24h" data-key="${escapeHtml(x.key)}" style="border-color:#dc2626; color:#dc2626;">🚫 Ban 24g</button>
      </div>
    `).join("");
    box.querySelectorAll(".btn-quick-ban-24h").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.key;
        if (!confirm(`Khóa 24 giờ đối với ${key.replace("__", " (")})?`)) return;
        const url = getSheetUrl();
        if (!url) return;
        const durationMs = 86400000;
        adminBansMap[key] = { until: Date.now() + durationMs, reason: "Nghi vấn Tool/Bot" };
        renderBanList();
        fetch(url, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain" },
          body: JSON.stringify({ action: "banStudent", key, durationMs })
        }).then(() => alert("🚫 Đã gửi lệnh Ban 24 giờ!"));
      });
    });
  }

  function renderMaintUI() {
    const badge = $("#maint-status-badge");
    const btn = $("#btn-toggle-maint");
    if (badge) {
      badge.textContent = maintEnabled ? "🔴 ĐANG BẬT BẢO TRÌ (Học sinh bị tạm khóa)" : "🟢 Đang hoạt động bình thường";
      badge.style.color = maintEnabled ? "#dc2626" : "#15803d";
      badge.style.fontWeight = "700";
    }
    if (btn) {
      btn.textContent = maintEnabled ? "🟢 Tắt Bảo Trì (Mở lại web)" : "🛠️ Bật Bảo Trì";
      btn.className = maintEnabled ? "btn btn-success btn-sm" : "btn btn-outline btn-sm";
    }
  }

  async function fetchMaintenanceStatus() {
    renderMaintUI();
    const url = getSheetUrl();
    if (url) {
      try {
        const res = await fetch(`${url}?action=status&t=${Date.now()}`);
        if (res.ok) {
          const st = await res.json();
          if (st && !Array.isArray(st) && typeof st.maintenance === "boolean") {
            maintEnabled = st.maintenance;
            unbansMap = st.unbans || {};
            adminBansMap = st.adminBans || {};
            if (st.message && $("#inp-maint-msg")) $("#inp-maint-msg").value = st.message;
            renderMaintUI();
            renderBanList();
            return;
          }
        }
      } catch {}
    }
    try {
      const res = await fetch(`status.json?t=${Date.now()}`, { cache: "no-store" });
      if (res.ok) {
        const st = await res.json();
        maintEnabled = Boolean(st && st.maintenance);
        if (st && st.message && $("#inp-maint-msg")) $("#inp-maint-msg").value = st.message;
        renderMaintUI();
      }
    } catch {}
  }

  async function fetchCloudLogs() {
    const url = getSheetUrl();
    if (!url) return;
    try {
      $("#ts-sync").textContent = "⏳ Đang tải...";
      const res = await fetch(url);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (Array.isArray(data)) {
        state.logs = data.filter((r) => isValidSheetRow(r));
        saveState();
        renderDashboard();
      }
    } catch {
      $("#ts-sync").textContent = "⚠️ Lỗi tải Sheet";
    }
  }

  function showLogin() {
    $("#tv-dashboard").classList.remove("active");
    $("#tv-login").classList.add("active");
    $("#btn-teacher-logout").style.display = "none";
  }

  function parseLogScore(score) {
    const firstPart = String(score ?? "").split("/")[0];
    const num = parseFloat(firstPart.replace(/[^\d.-]/g, ""));
    return Number.isFinite(num) ? num : 0;
  }

  function renderDashboard() {
    const rosters = window.CLASS_ROSTERS || {};
    const classKeys = Object.keys(rosters);
    const totalStudents = classKeys.reduce((acc, k) => acc + rosters[k].students.length, 0);

    $("#ts-classes").textContent = classKeys.length;
    $("#ts-students").textContent = totalStudents;
    $("#ts-logs").textContent = state.logs.length;
    $("#ts-sync").textContent = getSheetUrl() ? "✅ Đang bật" : "Chưa bật";

    // Filter dropdown
    const classes = Array.from(new Set([...classKeys, ...state.logs.map((l) => l.className).filter(Boolean)]));
    const sel = $("#teacher-filter-class");
    const cur = sel.value || "ALL";
    sel.innerHTML = `<option value="ALL">Tất cả lớp (${state.logs.length})</option>` +
      classes.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
    if (classes.includes(cur)) sel.value = cur;

    const q = ($("#teacher-search-log")?.value || "").trim().toLowerCase();
    let filtered = sel.value === "ALL" ? [...state.logs] : state.logs.filter((l) => l.className === sel.value);
    if (q) filtered = filtered.filter((l) => String(l.name).toLowerCase().includes(q));

    const sortLogMode = $("#teacher-sort-log")?.value || "newest";
    if (sortLogMode === "score_desc") {
      filtered.sort((a, b) => parseLogScore(b.score) - parseLogScore(a.score));
    } else if (sortLogMode === "score_asc") {
      filtered.sort((a, b) => parseLogScore(a.score) - parseLogScore(b.score));
    }

    const limit = showAllLogs ? filtered.length : 10;
    const shown = filtered.slice(0, limit);
    const infoEl = $("#teacher-logs-info");
    const toggleBtn = $("#btn-toggle-all-logs");
    if (infoEl) infoEl.textContent = `Đang hiển thị ${shown.length} / ${filtered.length} lượt làm bài (Xuất Excel sẽ xuất toàn bộ).`;
    if (toggleBtn) {
      toggleBtn.style.display = filtered.length > 10 ? "inline-flex" : "none";
      toggleBtn.textContent = showAllLogs ? "Thu gọn (10 lượt)" : `Xem tất cả (${filtered.length} lượt)`;
    }

    const tbody = $("#teacher-logs-body");
    if (!shown.length) {
      tbody.innerHTML = `<tr><td colspan="8" class="muted" style="text-align:center;">Không có dữ liệu phù hợp.</td></tr>`;
    } else {
      tbody.innerHTML = shown.map((l) => {
        const isCheating = String(l.mode).includes("⚠️");
        return `
        <tr style="${isCheating ? "background:#fef2f2;" : ""}">
          <td><strong>${escapeHtml(l.name)}</strong></td>
          <td>${escapeHtml(l.className)}</td>
          <td>Tin ${escapeHtml(String(l.grade))}</td>
          <td>${isCheating ? `<span style="color:#dc2626; font-weight:700;">🚨 ${escapeHtml(l.mode)}</span>` : escapeHtml(l.mode)}</td>
          <td><strong>${escapeHtml(String(l.score))}</strong></td>
          <td>${l.accuracy}%</td>
          <td><small>${l.avgSec ? escapeHtml(String(l.avgSec)) : "-"}</small></td>
          <td><small>${escapeHtml(l.time)}</small></td>
        </tr>`;
      }).join("");
    }

    $("#inp-sheet-url").value = getSheetUrl();
    $("#sheet-status-msg").textContent = getSheetUrl()
      ? "✅ Đang bật đồng bộ Google Sheets."
      : "Chưa gắn link Google Sheets (hiện chỉ lưu trên máy này).";

    renderRoster();
    renderEventRanking();
    renderPreEventRanking();
    renderBanList();
    renderSuspectsList();
  }

  function getPreEventList() {
    const agg = {};
    state.logs.forEach((l) => {
      if (parseSheetTimeMs(l.time) >= EVENT_START_MS) return;
      if (!String(l.mode).startsWith("Tốc độ ")) return;
      const pts = parseInt(String(l.score).replace(/[^\d]/g, ""), 10) || 0;
      const key = `${l.name}__${l.className}`;
      if (!agg[key]) agg[key] = { name: l.name, className: l.className, count: 0, total: 0 };
      agg[key].count++;
      if (pts > agg[key].total) agg[key].total = pts;
    });
    return Object.values(agg).sort((a, b) => b.total - a.total);
  }

  function renderPreEventRanking() {
    const tbody = $("#teacher-preevent-ranking");
    if (!tbody) return;
    const list = getPreEventList();
    if (!list.length) {
      tbody.innerHTML = `<tr><td colspan="6" class="muted" style="text-align:center;">Chưa có dữ liệu tiền sự kiện.</td></tr>`;
      return;
    }
    tbody.innerHTML = list.map((item, idx) => {
      const reached = item.total >= 15000;
      return `
        <tr>
          <td><strong>#${idx + 1}</strong></td>
          <td><strong>${escapeHtml(item.name)}</strong></td>
          <td>${escapeHtml(item.className)}</td>
          <td>${item.count} lượt</td>
          <td><strong>${item.total.toLocaleString("vi-VN")} đ</strong></td>
          <td>${reached ? "✅ Đạt 15.000đ" : `Chưa đạt (${item.total.toLocaleString("vi-VN")}đ)`}</td>
        </tr>`;
    }).join("");
  }

  let showAllEventRanking = false;

  function renderEventRanking() {
    const tbody = $("#teacher-event-ranking");
    if (!tbody) return;
    const clsSel = $("#teacher-event-class");
    const classKeys = Object.keys(window.CLASS_ROSTERS || {});
    if (clsSel && clsSel.options.length <= 1) {
      classKeys.forEach((cls) => {
        const opt = document.createElement("option");
        opt.value = cls;
        opt.textContent = `Lớp ${cls}`;
        clsSel.appendChild(opt);
      });
    }
    const selectedCls = clsSel ? clsSel.value : "ALL";

    const agg = {};
    state.logs.forEach((l) => {
      if (!isCurrentSeasonRow(l.time)) return;
      if (!String(l.mode).startsWith("Tốc độ ")) return;
      if (selectedCls !== "ALL" && l.className !== selectedCls) return;
      const pts = parseInt(String(l.score).replace(/[^\d]/g, ""), 10) || 0;
      const key = `${l.name}__${l.className}`;
      if (!agg[key]) agg[key] = { name: l.name, className: l.className, count: 0, total: 0 };
      agg[key].count++;
      if (pts > agg[key].total) agg[key].total = pts;
    });
    const list = Object.values(agg).sort((a, b) => b.total - a.total);
    const infoEl = $("#teacher-event-info");
    const toggleBtn = $("#btn-toggle-all-event");
    if (!list.length) {
      tbody.innerHTML = `<tr><td colspan="6" class="muted" style="text-align:center;">Chưa có dữ liệu Đấu Trường Tốc Độ${selectedCls !== "ALL" ? ` cho lớp ${escapeHtml(selectedCls)}` : ""}.</td></tr>`;
      if (infoEl) infoEl.textContent = "";
      if (toggleBtn) toggleBtn.style.display = "none";
      return;
    }
    const shown = showAllEventRanking ? list : list.slice(0, 20);
    if (infoEl) infoEl.textContent = `Đang hiển thị Top ${shown.length} / ${list.length} học sinh.`;
    if (toggleBtn) {
      toggleBtn.style.display = list.length > 20 ? "inline-flex" : "none";
      toggleBtn.textContent = showAllEventRanking ? "Thu gọn (Top 20)" : `Xem tất cả (${list.length} HS)`;
    }
    tbody.innerHTML = shown.map((item, idx) => {
      const reached = item.total >= 15000;
      const rankBadge = selectedCls === "ALL"
        ? (idx === 0 ? "🥇 Top 1 (70K)" : idx === 1 ? "🥈 Top 2 (50K)" : idx === 2 ? "🥉 Top 3 (30K)" : `#${idx + 1}`)
        : (idx === 0 ? "🥇 #1" : idx === 1 ? "🥈 #2" : idx === 2 ? "🥉 #3" : `#${idx + 1}`);
      return `
        <tr>
          <td><strong>${rankBadge}</strong></td>
          <td><strong>${escapeHtml(item.name)}</strong></td>
          <td>${escapeHtml(item.className)}</td>
          <td>${item.count} lượt</td>
          <td><strong style="color:var(--primary);">${item.total.toLocaleString("vi-VN")} đ</strong></td>
          <td>${reached ? "✅ Đạt 10đ TX" : `Còn ${(15000 - item.total).toLocaleString("vi-VN")}đ`}</td>
        </tr>`;
    }).join("");
  }

  function renderRoster() {
    const rosters = window.CLASS_ROSTERS || {};
    const clsSel = $("#teacher-roster-class");
    if (!clsSel.options.length) {
      Object.keys(rosters).forEach((cls) => {
        const opt = document.createElement("option");
        opt.value = cls;
        opt.textContent = `Lớp ${cls} (${rosters[cls].students.length} HS)`;
        clsSel.appendChild(opt);
      });
    }
    const cls = clsSel.value;
    const info = rosters[cls];
    if (!info) return;

    const classLogs = state.logs.filter((l) => l.className === cls);
    const countMap = {};
    classLogs.forEach((l) => {
      countMap[l.name] = (countMap[l.name] || 0) + 1;
    });

    const doneCount = info.students.filter((s) => (countMap[s.name] || 0) > 0).length;
    $("#teacher-roster-summary").textContent =
      `Lớp ${cls}: ${doneCount} / ${info.students.length} HS đã làm bài • Tổng cộng ${classLogs.length} lượt làm bài.`;

    let list = info.students.map((s, i) => ({
      stt: i + 1,
      name: s.name,
      attempts: countMap[s.name] || 0
    }));

    const sortMode = $("#teacher-roster-sort")?.value || "stt";
    if (sortMode === "most") {
      list.sort((a, b) => b.attempts - a.attempts || a.stt - b.stt);
    } else if (sortMode === "zero") {
      list = list.filter((x) => x.attempts === 0);
    }

    if (!list.length) {
      $("#teacher-roster-grid").innerHTML = `<p class="muted">Tuyệt vời! Tất cả học sinh lớp ${cls} đều đã làm bài.</p>`;
      return;
    }

    $("#teacher-roster-grid").innerHTML = list.map((x) => {
      const ok = x.attempts > 0;
      const badge = ok ? `✅ ${x.attempts} lượt` : `⏳ 0 lượt`;
      return `<div class="roster-chip ${ok ? "done" : ""}"><span>${x.stt}. ${escapeHtml(x.name)}</span><span style="white-space:nowrap;">${badge}</span></div>`;
    }).join("");
  }

  function exportCsv() {
    if (!state.logs.length) {
      alert("Chưa có dữ liệu để xuất!");
      return;
    }
    const header = ["Họ và tên", "Lớp", "Khối", "Chế độ", "Điểm", "Tỷ lệ đúng (%)", "Thời gian"];
    const rows = state.logs.map((l) => [l.name, l.className, `Tin ${l.grade}`, l.mode, l.score, l.accuracy, l.time]);
    const csvContent = "\uFEFF" + [header, ...rows].map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `KetQua_OnTap_TinHoc_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  }

  // Events
  $("#form-teacher-login").addEventListener("submit", (e) => {
    e.preventDefault();
    const err = $("#tv-login-err");
    err.style.display = "none";
    const targetHash = state.teacherPassHash || DEFAULT_TEACHER_HASH;
    if (sha256(`MDC2026:TEACHER:${$("#inp-teacher-pass").value}`) === targetHash) {
      state.teacherAuthed = true;
      saveState();
      $("#inp-teacher-pass").value = "";
      showDashboard();
    } else {
      err.textContent = "❌ Sai mật khẩu Giáo viên!";
      err.style.display = "block";
    }
  });

  $("#btn-teacher-logout").addEventListener("click", () => {
    state.teacherAuthed = false;
    saveState();
    showLogin();
  });

  let showAllLogs = false;

  $("#teacher-filter-class").addEventListener("change", renderDashboard);
  $("#teacher-sort-log")?.addEventListener("change", renderDashboard);
  $("#teacher-search-log")?.addEventListener("input", renderDashboard);
  $("#btn-toggle-all-logs")?.addEventListener("click", () => {
    showAllLogs = !showAllLogs;
    renderDashboard();
  });
  $("#teacher-roster-class").addEventListener("change", renderRoster);
  $("#teacher-roster-sort")?.addEventListener("change", renderRoster);
  $("#teacher-event-class")?.addEventListener("change", renderEventRanking);
  $("#btn-toggle-all-event")?.addEventListener("click", () => {
    showAllEventRanking = !showAllEventRanking;
    renderEventRanking();
  });
  $("#btn-export-csv").addEventListener("click", exportCsv);
  $("#btn-export-preevent")?.addEventListener("click", () => {
    const list = getPreEventList();
    if (!list.length) { alert("Chưa có dữ liệu tiền sự kiện!"); return; }
    const header = ["Hạng", "Họ và tên", "Lớp", "Số lượt Tốc Độ", "Tổng điểm Tiền Sự Kiện", "Mốc 15.000đ"];
    const rows = list.map((x, i) => [i + 1, x.name, x.className, x.count, x.total, x.total >= 15000 ? "Đạt >= 15000" : "Chưa đạt"]);
    const csv = "\uFEFF" + [header, ...rows].map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    a.download = "BangDiem_TienSuKien_Truoc_03_12_2026.csv";
    a.click();
  });
  $("#btn-clear-logs").addEventListener("click", () => {
    if (confirm("Xóa toàn bộ nhật ký làm bài trên máy này?")) {
      state.logs = [];
      saveState();
      renderDashboard();
    }
  });

  $("#btn-save-sheet-url").addEventListener("click", () => {
    state.sheetUrl = $("#inp-sheet-url").value.trim();
    saveState();
    renderDashboard();
    fetchCloudLogs();
    alert("Đã lưu cấu hình Google Sheets!");
  });

  $("#btn-sync-now")?.addEventListener("click", fetchCloudLogs);

  $("#btn-manual-ban")?.addEventListener("click", () => {
    const key = $("#ban-pick-student")?.value;
    const durationMs = Number($("#ban-pick-duration")?.value || 300000);
    if (!key) return;
    if (!confirm(`Xác nhận KHÓA Đấu Trường Tốc Độ đối với ${key.replace("__", " (")})?`)) return;
    const url = getSheetUrl();
    if (!url) return;
    adminBansMap[key] = { until: Date.now() + durationMs, reason: "Admin khóa thủ công" };
    renderBanList();
    fetch(url, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ action: "banStudent", key, durationMs })
    }).then(() => {
      alert("🚫 Đã gửi lệnh Tự Ban! Học sinh sẽ bị khóa trong tối đa 10 giây và tự gỡ khi hết hạn.");
    }).catch(() => {
      alert("⚠️ Lỗi kết nối khi gửi lệnh Ban!");
    });
  });

  setInterval(() => {
    if ($("#tv-dashboard")?.classList.contains("active")) renderBanList();
  }, 10000);

  $("#btn-toggle-maint")?.addEventListener("click", () => {
    const next = !maintEnabled;
    const msg = ($("#inp-maint-msg")?.value || "").trim() || "Hệ thống bảo trì định kỳ từ 23h30 đến 23h59. Vui lòng quay lại sau 23h59!";
    if (!confirm(next ? "BẬT chế độ bảo trì ngay? Toàn bộ học sinh sẽ tạm thời không vào làm bài được." : "TẮT chế độ bảo trì và mở lại hệ thống cho học sinh?")) return;
    const url = getSheetUrl();
    if (!url) {
      alert("Chưa có link Google Apps Script Web App!");
      return;
    }
    maintEnabled = next;
    renderMaintUI();
    fetch(url, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ action: "setMaintenance", maintenance: next, message: msg })
    }).then(async () => {
      try {
        const chk = await fetch(`${url}?action=status&t=${Date.now()}`);
        const st = await chk.json();
        if (Array.isArray(st)) {
          alert("⚠️ Google Apps Script trên Sheet vẫn là BẢN CŨ nên chưa nhận lệnh bảo trì!\n\nThầy/cô hãy kéo xuống cuối trang → bấm 'Xem & Copy mã Google Apps Script' → dán vào Apps Script → Deploy (New version) rồi bấm lại nút này nhé.");
          return;
        }
      } catch {}
      alert(next ? "🛠️ Đã BẬT chế độ bảo trì! Toàn bộ học sinh sẽ thấy màn hình bảo trì trong tối đa 30 giây." : "🟢 Đã TẮT chế độ bảo trì và mở lại hệ thống!");
    }).catch(() => {
      alert("⚠️ Lỗi kết nối khi gửi lệnh bảo trì!");
    });
  });

  $("#btn-copy-script").addEventListener("click", () => {
    navigator.clipboard?.writeText($("#apps-script-code").textContent);
    alert("Đã copy mã Google Apps Script!");
  });

  $("#btn-change-pass").addEventListener("click", () => {
    const np = $("#inp-new-teacher-pass").value.trim();
    if (np.length < 4) {
      alert("Mật khẩu mới cần ít nhất 4 ký tự!");
      return;
    }
    state.teacherPassHash = sha256(`MDC2026:TEACHER:${np}`);
    $("#inp-new-teacher-pass").value = "";
    saveState();
    alert("Đã đổi mật khẩu Giáo viên thành công!");
  });

  if (state.teacherAuthed) showDashboard();

  // Hiệu ứng tuyết rơi mùa Giáng Sinh
  (function initSnowfall() {
    const canvas = document.getElementById("snow-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });
    const flakes = Array.from({ length: 36 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: 1.5 + Math.random() * 2.8, vy: 0.5 + Math.random() * 1,
      vx: (Math.random() - 0.5) * 0.4, a: 0.35 + Math.random() * 0.4
    }));
    function draw() {
      ctx.clearRect(0, 0, w, h);
      flakes.forEach((f) => {
        f.y += f.vy; f.x += f.vx;
        if (f.y > h) { f.y = -6; f.x = Math.random() * w; }
        if (f.x > w) f.x = 0; if (f.x < 0) f.x = w;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.a})`; ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    draw();
  })();
})();
