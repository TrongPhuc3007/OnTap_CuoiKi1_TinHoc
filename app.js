(function () {
  const DATA = window.QUIZ_DATA;
  try { delete window.QUIZ_DATA; } catch {} // Ẩn ngân hàng đáp án khỏi console / extension thứ 3
  const STORAGE_KEY = "tinHocReview_v1";
  // Thầy/Cô có thể dán link Google Apps Script vào đây nếu muốn tự động đồng bộ cho mọi học sinh
  const DEFAULT_SHEET_URL = "https://script.google.com/macros/s/AKfycbyQydCB_8UpxBYprx72bfdzGD7XUP2sItJZyOM9JcxZFGVrrhONexrO8rbb8Z59xP5vLQ/exec";
  // Mốc reset tự động cho sự kiện chính thức: 00h00p ngày 03/12/2026 (giờ VN)
  const EVENT_START_MS = new Date("2026-12-03T00:00:00+07:00").getTime();
  const BAN_START_MS = new Date("2026-12-03T22:38:00+07:00").getTime();
  const EVENT_SEASON = "2026-12-03";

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
    if (!/^(Tốc độ (30s|60s)|Luyện tập|Ôn câu sai|Sinh tồn \(3 tim\)|Đúng\/Sai|Thi thử Cuối kì)( \(⚠️ Nghi vấn Tool\/Auto-click\))?( \(⚠️ Rời tab \d+ lần\))?$/.test(m)) {
      return false;
    }
    const pts = parseInt(String(r.score).replace(/[^\d]/g, ""), 10) || 0;
    if (r.name === "Nguyễn Duy Quang" && pts >= 50000) return false;
    return true;
  }

  function isCurrentSeasonRow(timeVal) {
    if (Date.now() < EVENT_START_MS) return true; // Trước 00:00 3/12: chạy thử nghiệm
    return parseSheetTimeMs(timeVal) >= EVENT_START_MS;
  }

  const defaultState = {
    grade: "11",
    xp: 0,
    bestStreak: 0,
    sound: true,
    masteredMcq: [],
    wrongMcq: [],
    masteredEssay: [],
    leaderboard: { "11": [], "10": [] },
    classLeaderboard: { "11": [], "10": [] },
    speedTotal: 0,
    eventSeason: "",
    powerups: { fifty: 0, freeze: 0, shield: 0 },
    daily: { date: "", practice: false, speed: false, claimedPractice: false, claimedSpeed: false },
    user: { name: "", className: "" },
    teacherPass: "banhbao23032004",
    teacherAuthed: false,
    sheetUrl: DEFAULT_SHEET_URL,
    logs: []
  };

  let state = loadState();
  if (Date.now() >= EVENT_START_MS && state.eventSeason !== EVENT_SEASON) {
    state.eventSeason = EVENT_SEASON;
    state.speedTotal = 0;
    state.leaderboard = { "11": [], "10": [] };
    state.classLeaderboard = { "11": [], "10": [] };
    state.logs = [];
    saveState();
  }
  if (!state.maxModeMigrated) {
    state.maxModeMigrated = true;
    state.speedTotal = 0;
    state.leaderboard = { "11": [], "10": [] };
    saveState();
  }

  // Active session state
  let session = {
    mode: "practice", // practice | speed | wrong
    questions: [],
    index: 0,
    score: 0,
    correctCount: 0,
    streak: 0,
    answered: false,
    timerId: null,
    timeLeft: 60,
    reviewLog: [],
    lastSetup: null
  };

  let tfSession = {
    items: [],
    index: 0,
    score: 0,
    answers: {}, // { a: true, b: false... }
    checked: false
  };

  let examSession = {
    mcq: [],
    tf: [],
    essay: [],
    mcqAns: {},
    tfAns: {},
    essayNotes: {},
    timerId: null,
    timeLeft: 45 * 60
  };

  let fcSession = {
    essays: [],
    index: 0
  };

  // ==================== STORAGE ====================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      return { ...structuredClone(defaultState), ...JSON.parse(raw) };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  // ==================== SOUND (Web Audio API) ====================
  let audioCtx = null;
  function playTone(type) {
    if (!state.sound) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === "ok") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.12);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.23);
      } else if (type === "err") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.linearRampToValueAtTime(160, now + 0.18);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.21);
      } else if (type === "win") {
        // Giai điệu Jingle Bells ngắn mừng chiến thắng!
        const notes = [
          [659.25, 0], [659.25, 0.14], [659.25, 0.28],
          [659.25, 0.50], [659.25, 0.64], [659.25, 0.78],
          [659.25, 1.00], [783.99, 1.14], [523.25, 1.28], [587.33, 1.42], [659.25, 1.56]
        ];
        notes.forEach(([freq, delay]) => {
          const o = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          o.type = "triangle";
          o.connect(g);
          g.connect(audioCtx.destination);
          o.frequency.setValueAtTime(freq, now + delay);
          g.gain.setValueAtTime(0.12, now + delay);
          g.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.22);
          o.start(now + delay);
          o.stop(now + delay + 0.24);
        });
      }
    } catch {}
  }

  // ==================== CONFETTI ====================
  function launchConfetti() {
    const canvas = document.getElementById("confetti-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#6366f1", "#0ea5e9", "#10b981", "#f59e0b", "#ec4899"];
    const pieces = Array.from({ length: 90 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height * 0.5,
      w: 8 + Math.random() * 6,
      h: 5 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4,
      rot: Math.random() * 360,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frames = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += 5;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frames++;
      if (frames < 120) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    tick();
  }

  // ==================== HELPERS ====================
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function shuffleMcqItem(q) {
    const idxs = shuffle([0, 1, 2, 3]);
    return {
      ...q,
      options: idxs.map((i) => q.options[i]),
      answer: idxs.indexOf(q.answer)
    };
  }

  function levelLabel(lvl) {
    return lvl === "B" ? "Biết" : lvl === "H" ? "Hiểu" : "Vận dụng";
  }

  function showView(name) {
    clearTimers();
    $$(".view").forEach((v) => v.classList.remove("active"));
    $(`#view-${name}`).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function clearTimers() {
    if (session.timerId) {
      clearInterval(session.timerId);
      session.timerId = null;
    }
    if (examSession.timerId) {
      clearInterval(examSession.timerId);
      examSession.timerId = null;
    }
    const mModal = document.getElementById("anti-macro-modal");
    if (mModal) mModal.remove();
    macroCheckPending = false;
  }

  function getRank(xp) {
    if (xp >= 1500) return "👑 Bậc Thầy Tin Học";
    if (xp >= 700) return "🚀 Kiến Trúc Sư Dữ Liệu";
    if (xp >= 250) return "⚔️ Chiến Binh Code";
    return "🌱 Tân Binh Tin Học";
  }

  function updateTopbarStats() {
    $("#stat-xp").textContent = `${state.xp} XP`;
    $("#stat-best-streak").textContent = state.bestStreak;
  }

  // ==================== RENDER HOME ====================
  function renderHome() {
    const g = DATA.grades[state.grade];
    const gradeMcq = DATA.mcq.filter((q) => q.grade === state.grade);
    const masteredCount = gradeMcq.filter((q) => state.masteredMcq.includes(q.id)).length;
    const pct = gradeMcq.length ? Math.round((masteredCount / gradeMcq.length) * 100) : 0;

    $("#stat-xp").textContent = `${state.xp} XP`;
    $("#stat-best-streak").textContent = state.bestStreak;
    $("#btn-sound").textContent = state.sound ? "🔊" : "🔇";
    $("#stat-user-name").textContent = state.user.name
      ? `${state.user.name} (${state.user.className})`
      : "Đăng nhập";
    const logoutBtn = $("#btn-student-logout");
    if (logoutBtn) logoutBtn.style.display = state.user.name ? "inline-flex" : "none";

    // Khóa chặt khối lớp theo tài khoản học sinh đã đăng nhập (trừ ADMIN được phép chuyển khối quan sát)
    const gradeSwitcher = $("#topbar-grade-switcher");
    const gradeBadge = $("#topbar-grade-badge");
    if (state.user.name && state.user.username !== "ADMIN") {
      if (gradeSwitcher) gradeSwitcher.style.display = "none";
      if (gradeBadge) {
        gradeBadge.style.display = "inline-flex";
        gradeBadge.textContent = `📘 ${g.name}`;
      }
    } else {
      if (gradeSwitcher) gradeSwitcher.style.display = "inline-flex";
      if (gradeBadge) gradeBadge.style.display = "none";
    }

    $("#hero-rank").textContent = getRank(state.xp);
    $("#hero-title").textContent = `Sẵn sàng chinh phục ${g.name}?`;
    $("#hero-subtitle").textContent = `${g.subtitle} — ${gradeMcq.length} câu Trắc nghiệm, 5 tình huống Đúng/Sai & 5 bài Tự luận.`;
    $("#hero-progress-text").textContent = `${masteredCount} / ${gradeMcq.length} câu (${pct}%)`;
    $("#hero-progress-fill").style.width = `${pct}%`;

    const wrongInGrade = state.wrongMcq.filter((id) =>
      gradeMcq.some((q) => q.id === id)
    );
    $("#wrong-count-label").textContent =
      wrongInGrade.length > 0 ? `Ôn ${wrongInGrade.length} câu sai →` : "Mở kho ôn tập →";

    // Lessons grid
    const grid = $("#lessons-grid");
    grid.innerHTML = "";
    g.lessons.forEach((ls) => {
      const lsMcq = gradeMcq.filter((q) => q.lesson === ls.id);
      const lsMastered = lsMcq.filter((q) => state.masteredMcq.includes(q.id)).length;
      const lsPct = lsMcq.length ? Math.round((lsMastered / lsMcq.length) * 100) : 0;
      const card = document.createElement("div");
      card.className = "lesson-card";
      card.innerHTML = `
        <div class="lesson-card-top">
          <span class="lesson-tag">Bài ${ls.id}</span>
          <span class="lesson-pct">${lsPct}%</span>
        </div>
        <h4>${ls.title.replace(/^Bài \d+:\s*/, "")}</h4>
        <div class="progress-bar" style="background: var(--border); height: 7px;">
          <div class="progress-fill" style="width:${lsPct}%; background: var(--primary);"></div>
        </div>
      `;
      card.addEventListener("click", () => {
        openSetupWithLesson(ls.id);
      });
      grid.appendChild(card);
    });

    // Speed goal & Online Leaderboard (không giới hạn điểm tối đa để đua Top 1)
    const spdTotal = state.speedTotal || 0;
    const spdPct = Math.min(100, Math.round((spdTotal / 15000) * 100));
    if ($("#speed-goal-text")) {
      $("#speed-goal-text").textContent = spdTotal >= 15000
        ? `🎉 ${spdTotal.toLocaleString("vi-VN")}đ (Đã đạt mốc 15.000đ — Đang đua Top 1!)`
        : `${spdTotal.toLocaleString("vi-VN")} / 15.000 (${spdPct}%)`;
    }
    if ($("#speed-goal-fill")) $("#speed-goal-fill").style.width = `${spdPct}%`;

    const txEl = $("#tx10-checklist");
    if (txEl) {
      const doneCourse = gradeMcq.length > 0 && masteredCount >= gradeMcq.length;
      const doneSpeed = spdTotal >= 15000;
      const both = doneCourse && doneSpeed;
      txEl.innerHTML = `
        <div><strong>🎯 Điều kiện nhận cột 10đ TX:</strong></div>
        <div>${doneCourse ? "✅" : "⏳"} Hoàn thành 100% khóa học (${masteredCount}/${gradeMcq.length} câu)</div>
        <div>${doneSpeed ? "✅" : "⏳"} Đạt 15.000 điểm Đấu Trường Tốc Độ (${spdTotal.toLocaleString("vi-VN")}/15.000)</div>
        ${both ? `<div style="color:#15803d; font-weight:800; margin-top:2px;">🎁 CHÚC MỪNG! Bạn đã đủ điều kiện 1 cột 10đ TX (Tiếp tục đua Top 1 ly nước 70K!)</div>` : ""}
      `;
    }

    if ($("#lb-grade-label")) $("#lb-grade-label").textContent = g.name;
    renderCurrentLeaderboard();
    renderGamifyHome(gradeMcq, masteredCount);

    $$(".grade-pill[data-grade]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.grade === state.grade);
    });
  }

  let currentLbTab = "individual";

  function renderCurrentLeaderboard() {
    if (currentLbTab === "classes") {
      renderClassLeaderboard((state.classLeaderboard && state.classLeaderboard[state.grade]) || []);
    } else {
      renderLeaderboardList(state.leaderboard[state.grade] || []);
    }
  }

  function renderClassLeaderboard(entries) {
    const lbList = $("#leaderboard-list");
    if (!lbList) return;
    if (!entries.length) {
      lbList.innerHTML = `<p class="muted">Chưa có dữ liệu thi đua giữa các lớp. Hãy bấm Cập nhật!</p>`;
      return;
    }
    lbList.innerHTML = entries
      .map((e, i) => {
        const isMyClass = state.user.className && e.name === state.user.className;
        return `
        <div class="lb-row" style="${isMyClass ? "border:1.5px solid var(--primary); background:var(--primary-soft);" : ""}">
          <span class="lb-rank">${i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`}</span>
          <span class="lb-name">Lớp ${escapeHtml(e.name)} (${e.players} HS tham gia)</span>
          <span class="lb-score">${Number(e.score).toLocaleString("vi-VN")} điểm</span>
        </div>`;
      })
      .join("");
  }

  function ensureTodayDaily() {
    const today = new Date().toISOString().slice(0, 10);
    if (!state.daily || state.daily.date !== today) {
      state.daily = { date: today, practice: false, speed: false, claimedPractice: false, claimedSpeed: false };
      saveState();
    }
  }

  function renderGamifyHome(gradeMcq, masteredCount) {
    ensureTodayDaily();
    // 1. Badges
    const badgesEl = $("#hero-badges");
    if (badgesEl) {
      const badges = [];
      if (state.xp >= 100) badges.push("🌱 Khởi Hành");
      if (gradeMcq.length && masteredCount >= Math.ceil(gradeMcq.length * 0.5)) badges.push("🎯 Thợ Săn Kiến Thức");
      if (gradeMcq.length && masteredCount >= gradeMcq.length) badges.push("👑 Chinh Phục 100%");
      if (state.bestStreak >= 10) badges.push("🔥 Chuỗi Bất Bại");
      if ((state.speedTotal || 0) >= 15000) badges.push("⚡ Vượt Mốc 15.000đ");
      badgesEl.innerHTML = badges.map((b) => `<span class="ach-badge">${b}</span>`).join("");
    }

    // 2. Daily quests
    const qEl = $("#daily-quest-list");
    if (qEl) {
      qEl.innerHTML = `
        <div class="quest-row ${state.daily.practice ? "done" : ""}">
          <span>📖 Hoàn thành 1 lượt Luyện tập hoặc Đúng/Sai</span>
          <strong>${state.daily.practice ? "✅ +50 XP" : "0/1"}</strong>
        </div>
        <div class="quest-row ${state.daily.speed ? "done" : ""}">
          <span>⚡ Chơi 1 lượt Đấu Trường Tốc Độ 30s</span>
          <strong>${state.daily.speed ? "✅ +50 XP" : "0/1"}</strong>
        </div>
      `;
    }

    // 3. Power-up counts
    const pu = state.powerups || { fifty: 0, freeze: 0, shield: 0 };
    if ($("#pu-count-fifty")) $("#pu-count-fifty").textContent = pu.fifty || 0;
    if ($("#pu-count-freeze")) $("#pu-count-freeze").textContent = pu.freeze || 0;
    if ($("#pu-count-shield")) $("#pu-count-shield").textContent = pu.shield || 0;
  }

  function maskScoreTop2(score) {
    const s = String(Math.max(0, Math.floor(Number(score) || 0)));
    if (s.length <= 2) return `${s} điểm`;
    return `${s.slice(0, 2)}${"*".repeat(s.length - 2)} điểm`;
  }

  function renderLeaderboardList(entries) {
    const lbList = $("#leaderboard-list");
    if (!lbList) return;
    if (!entries.length) {
      lbList.innerHTML = `<p class="muted">Chưa có thành tích nào. Hãy vào Đấu Trường Tốc Độ để ghi danh!</p>`;
      return;
    }
    const labels = ["🥇 Top 1 (70K)", "🥈 Top 2 (50K)", "🥉 Top 3 (30K)"];
    let html = entries
      .slice(0, 3)
      .map((e, i) => {
        let cls = e.className || "";
        if (!cls && e.name) {
          const m = String(e.name).match(/\(([^)]+)\)$/);
          cls = m ? m[1] : "";
        }
        return `
        <div class="lb-row">
          <span class="lb-rank" style="width:auto; min-width:110px;">${labels[i] || `#${i + 1}`}</span>
          <span class="lb-name">${cls ? `Lớp <strong>${escapeHtml(cls)}</strong> (Ẩn danh)` : "Thí sinh ẩn danh"}</span>
          <span class="lb-score">${maskScoreTop2(e.score)}</span>
        </div>`;
      })
      .join("");

    if (state.user.name && state.user.username !== "ADMIN" && state.myRankInfo && state.myRankInfo.totalPlayers > 0) {
      const { rank, totalPlayers } = state.myRankInfo;
      if (rank > 0) {
        html += `
        <div class="lb-row" style="margin-top:8px; border:1.5px solid var(--primary); background:var(--primary-soft);">
          <span class="lb-rank" style="width:auto; min-width:110px;">📍 Hạng của bạn</span>
          <span class="lb-name"><strong>#${rank}</strong> / ${totalPlayers} thí sinh</span>
          <span class="lb-score">${(state.speedTotal || 0).toLocaleString("vi-VN")} điểm</span>
        </div>`;
      } else {
        html += `
        <div class="lb-row" style="margin-top:8px; border:1px dashed var(--border);">
          <span class="lb-rank" style="width:auto; min-width:110px;">📍 Hạng của bạn</span>
          <span class="lb-name muted">Chưa có hạng (${totalPlayers} thí sinh đã thi)</span>
          <span class="lb-score">0 điểm</span>
        </div>`;
      }
    }
    lbList.innerHTML = html;
  }

  let lastLocalSpeedUpdateAt = 0;

  async function fetchOnlineLeaderboard() {
    const url = state.sheetUrl || DEFAULT_SHEET_URL;
    if (!url) return;
    const reqStartedAt = Date.now();
    try {
      const [res, stRes] = await Promise.all([
        fetch(url),
        fetch(`${url}?action=status&t=${Date.now()}`).catch(() => null)
      ]);
      if (stRes && stRes.ok) {
        try {
          const stData = await stRes.json();
          if (stData && !Array.isArray(stData) && stData.unbans) {
            state.unbansMap = stData.unbans;
          }
        } catch {}
      }
      if (!res.ok) return;
      const rows = await res.json();
      if (!Array.isArray(rows)) return;

      // Take BEST single-round Speed Run score (MAX) across all 8 classes — prevents spam grinding
      const totals = {};
      const classTotals = {};
      const myBanKey = state.user.name ? `${state.user.name} (${state.user.className})` : "";
      const myUnbanKey = state.user.name ? `${state.user.name}__${state.user.className}` : "";
      const myUnbanAt = Number((state.unbansMap && myUnbanKey && state.unbansMap[myUnbanKey]) || 0);
      const minBanMs = Math.max(BAN_START_MS, myUnbanAt);
      let sheetBotCount = 0;
      let latestBotMs = 0;
      let sheetXpEst = 0;
      rows.forEach((r) => {
        if (!isValidSheetRow(r)) return;
        if (!isCurrentSeasonRow(r.time)) return;
        if (state.user.name && `${r.name} (${r.className})` === myBanKey) {
          if (String(r.mode).includes("Tool/Auto-click")) {
            const tMs = parseSheetTimeMs(r.time);
            if (tMs >= minBanMs) {
              sheetBotCount++;
              if (tMs > latestBotMs) latestBotMs = tMs;
            }
          } else {
            const rPts = parseInt(String(r.score).replace(/[^\d]/g, ""), 10) || 0;
            const rAcc = parseInt(r.accuracy, 10) || 0;
            if (rPts > 0) sheetXpEst += Math.max(30, Math.round(rPts * 0.5)) + (rAcc >= 80 ? 30 : 0);
          }
        }
        if (!String(r.mode).startsWith("Tốc độ ")) return;
        const pts = parseInt(String(r.score).replace(/[^\d]/g, ""), 10) || 0;
        const key = `${r.name} (${r.className})`;
        if (pts > (totals[key] || 0)) totals[key] = pts;
        if (r.className && r.className !== "-") {
          if (!classTotals[r.className]) classTotals[r.className] = { score: 0, players: new Set() };
          classTotals[r.className].score += pts;
          classTotals[r.className].players.add(r.name);
        }
      });

      const onlineLb = Object.entries(totals)
        .map(([name, score]) => ({ name, score }))
        .sort((a, b) => b.score - a.score);

      const classLb = Object.entries(classTotals)
        .map(([name, v]) => ({ name, score: v.score, players: v.players.size }))
        .sort((a, b) => b.score - a.score);

      if (!state.classLeaderboard) state.classLeaderboard = { "11": [], "10": [] };
      state.classLeaderboard[state.grade] = classLb;

      if (state.user.name) {
        if (myUnbanAt > (state.lastBanAt || 0)) {
          state.banLevel = 0;
          state.banUntil = 0;
          state.lastBanAt = 0;
        }
        if (sheetBotCount > (state.banLevel || 0)) {
          state.banLevel = sheetBotCount;
          state.lastBanAt = Math.max(state.lastBanAt || 0, latestBotMs || Date.now());
          state.banUntil = computeBanUntil(state.banLevel, state.lastBanAt);
        }
        if (sheetXpEst > (state.xp || 0)) {
          state.xp = sheetXpEst;
          updateTopbarStats();
        }
        saveState();
      }

      if (onlineLb.length) {
        state.leaderboard[state.grade] = onlineLb.slice(0, 10);
        if (state.user.name) {
          const myKey = `${state.user.name} (${state.user.className})`;
          const sheetBest = totals[myKey] || 0;
          state.speedTotal = lastLocalSpeedUpdateAt > reqStartedAt
            ? Math.max(state.speedTotal || 0, sheetBest)
            : sheetBest;
          const myIdx = onlineLb.findIndex((x) => x.name === myKey);
          state.myRankInfo = {
            rank: myIdx >= 0 ? myIdx + 1 : 0,
            totalPlayers: onlineLb.length
          };
          if ($("#speed-goal-text")) {
            const pct = Math.min(100, Math.round((state.speedTotal / 15000) * 100));
            $("#speed-goal-text").textContent = state.speedTotal >= 15000
              ? `🎉 ${state.speedTotal.toLocaleString("vi-VN")}đ (Đã đạt mốc 15.000đ — Đang đua Top 1!)`
              : `${state.speedTotal.toLocaleString("vi-VN")} / 15.000 (${pct}%)`;
            $("#speed-goal-fill").style.width = `${pct}%`;
          }
        }
        saveState();
        if ($("#view-home")?.classList.contains("active")) {
          renderHome();
        } else {
          renderCurrentLeaderboard();
        }
      } else if (classLb.length) {
        saveState();
        if ($("#view-home")?.classList.contains("active")) {
          renderHome();
        } else {
          renderCurrentLeaderboard();
        }
      }
    } catch {}
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  // ==================== PRACTICE SETUP ====================
  let setupSelection = { lesson: "ALL", type: "mcq", level: "ALL", count: 10 };

  function openSetupWithLesson(lessonId = "ALL") {
    setupSelection.lesson = lessonId;
    const g = DATA.grades[state.grade];
    const chipsWrap = $("#setup-lesson-chips");
    chipsWrap.innerHTML = `<button class="chip ${lessonId === "ALL" ? "active" : ""}" data-lesson="ALL">Tất cả bài</button>`;
    g.lessons.forEach((ls) => {
      chipsWrap.innerHTML += `<button class="chip ${lessonId === ls.id ? "active" : ""}" data-lesson="${ls.id}">Bài ${ls.id}</button>`;
    });

    chipsWrap.querySelectorAll(".chip").forEach((c) => {
      c.addEventListener("click", () => {
        chipsWrap.querySelectorAll(".chip").forEach((x) => x.classList.remove("active"));
        c.classList.add("active");
        setupSelection.lesson = c.dataset.lesson;
      });
    });

    showView("setup");
  }

  function initSetupListeners() {
    $("#setup-type-chips").addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      $$("#setup-type-chips .chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      setupSelection.type = btn.dataset.type;
      const isMcq = setupSelection.type === "mcq";
      $("#setup-level-group").style.display = isMcq ? "block" : "none";
      $("#setup-count-group").style.display = isMcq ? "block" : "none";
    });

    $("#setup-level-chips").addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      $$("#setup-level-chips .chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      setupSelection.level = btn.dataset.level;
    });

    $("#setup-count-chips").addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      $$("#setup-count-chips .chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      setupSelection.count = parseInt(btn.dataset.count, 10);
    });

    $("#btn-start-practice").addEventListener("click", () => {
      if (setupSelection.type === "tf") {
        startTrueFalse(setupSelection.lesson);
      } else {
        let pool = DATA.mcq.filter((q) => q.grade === state.grade);
        if (setupSelection.lesson !== "ALL") pool = pool.filter((q) => q.lesson === setupSelection.lesson);
        if (setupSelection.level !== "ALL") pool = pool.filter((q) => q.level === setupSelection.level);
        if (!pool.length) {
          alert("Không có câu hỏi nào khớp bộ lọc này!");
          return;
        }
        const picked = shuffle(pool).slice(0, setupSelection.count);
        startMcqSession("practice", picked);
      }
    });
  }

  // ==================== MCQ & SPEED RUN ARENA ====================
  let cheatWarnings = 0;
  let suppressAntiCheatUntil = 0;
  let blurGraceTimer = null;
  let lastAnswerAt = 0;
  let clickCoords = [];
  let answerIntervals = [];
  let macroCheckPending = false;

  function triggerAntiMacroCheck(onPass) {
    macroCheckPending = true;
    if (session.timerId) {
      clearInterval(session.timerId);
      session.timerId = null;
    }
    const icons = [
      { e: "🎄", name: "Cây Thông" },
      { e: "⭐", name: "Ngôi Sao" },
      { e: "🎁", name: "Hộp Quà" },
      { e: "🔔", name: "Cái Chuông" }
    ];
    const target = icons[Math.floor(Math.random() * icons.length)];
    const shuffled = shuffle(icons);
    let wrongTries = 0;

    let modal = document.getElementById("anti-macro-modal");
    if (modal) modal.remove();
    modal = document.createElement("div");
    modal.id = "anti-macro-modal";
    modal.style.cssText = "position:fixed;inset:0;z-index:99998;background:rgba(15,23,42,0.88);display:flex;align-items:center;justify-content:center;padding:20px;";
    modal.innerHTML = `
      <div style="max-width:380px;width:100%;background:#fff;border-radius:18px;padding:24px;text-align:center;box-shadow:0 20px 45px rgba(0,0,0,0.4);">
        <div style="font-size:1.5rem;margin-bottom:6px;">🛡️ Xác minh người thật</div>
        <p style="margin:0 0 14px;color:#475569;font-size:0.95rem;">
          Để chống Macro / Auto, hãy bấm vào biểu tượng:<br/>
          <strong style="font-size:1.15rem;color:#b91c1c;">${target.e} ${target.name}</strong>
        </p>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;">
          ${shuffled.map((ic) => `<button class="btn btn-outline macro-pick-btn" data-icon="${ic.e}" style="font-size:1.8rem;padding:14px;">${ic.e}</button>`).join("")}
        </div>
        <small style="display:block;margin-top:10px;color:#64748b;">⏱ Đồng hồ đang tạm dừng, không bị trừ giây.</small>
      </div>`;
    document.body.appendChild(modal);

    modal.querySelectorAll(".macro-pick-btn").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        if (ev && ev.isTrusted === false) {
          modal.remove();
          macroCheckPending = false;
          session.botFlagged = true;
          session.score = 0;
          applyToolBan();
          finishMcqSession();
          return;
        }
        if (btn.dataset.icon === target.e) {
          modal.remove();
          macroCheckPending = false;
          if (session.mode === "speed" && !session.timerId && session.timeLeft > 0) {
            session.timerId = setInterval(() => {
              session.timeLeft--;
              $("#quiz-timer").textContent = `⏱ ${Math.max(0, session.timeLeft)}s`;
              if (session.timeLeft <= 0) finishMcqSession();
            }, 1000);
          }
          if (onPass) onPass();
        } else {
          wrongTries++;
          btn.disabled = true;
          btn.style.opacity = "0.35";
          if (wrongTries >= 2) {
            modal.remove();
            macroCheckPending = false;
            session.botFlagged = true;
            session.score = 0;
            applyToolBan();
            showCheatToast(`🚫 Trả lời sai xác minh chống Macro! Hủy điểm & Khóa Cấp ${state.banLevel || 1}.`);
            finishMcqSession();
          }
        }
      });
    });
  }

  function showCheatToast(msg) {
    const old = document.querySelector(".cheat-toast");
    if (old) old.remove();
    const el = document.createElement("div");
    el.className = "cheat-toast";
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 4000);
  }

  let shieldActive = false;

  function updateArenaPowerups() {
    const bar = $("#speed-powerups-bar");
    if (!bar) return;
    if (session.mode !== "speed") {
      bar.style.display = "none";
      return;
    }
    bar.style.display = "flex";
    const pu = state.powerups || { fifty: 0, freeze: 0, shield: 0 };
    $("#arena-pu-fifty").textContent = pu.fifty || 0;
    $("#arena-pu-freeze").textContent = pu.freeze || 0;
    $("#arena-pu-shield").textContent = pu.shield || 0;
    $("#use-pu-fifty").disabled = !pu.fifty || session.usedFifty || session.answered;
    $("#use-pu-freeze").disabled = !pu.freeze || session.usedFreeze;
    $("#use-pu-shield").disabled = !pu.shield || shieldActive;
  }

  function enterFullscreenSafe() {
    try {
      const el = document.documentElement;
      if (el.requestFullscreen && !document.fullscreenElement) {
        el.requestFullscreen().catch(() => {});
      }
    } catch {}
  }

  function exitFullscreenSafe() {
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    } catch {}
  }

  const BAN_DURATIONS_MS = [
    5 * 60 * 1000,
    30 * 60 * 1000,
    24 * 60 * 60 * 1000,
    365 * 24 * 60 * 60 * 1000
  ];

  function computeBanUntil(level, fromMs) {
    const idx = Math.min(BAN_DURATIONS_MS.length - 1, Math.max(0, level - 1));
    return fromMs + BAN_DURATIONS_MS[idx];
  }

  function getActiveBanInfo() {
    if (state.user.username === "ADMIN") return null;
    const level = state.banLevel || 0;
    const until = state.banUntil || 0;
    if (level <= 0 || Date.now() >= until) return null;
    return { level, until, permanent: level >= 4 };
  }

  function formatRemainingBan(until) {
    const diff = Math.max(0, until - Date.now());
    const hrs = Math.floor(diff / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    if (hrs >= 24) return "Khóa vĩnh viễn mùa giải (liên hệ Giáo viên)";
    if (hrs > 0) return `${hrs} giờ ${mins} phút`;
    return `${mins} phút ${secs} giây`;
  }

  function applyToolBan() {
    if (state.user.username === "ADMIN") return;
    state.banLevel = (state.banLevel || 0) + 1;
    state.lastBanAt = Date.now();
    state.banUntil = computeBanUntil(state.banLevel, state.lastBanAt);
    saveState();
  }

  let isMaintenanceActive = false;

  function startMcqSession(mode, questions) {
    if (isMaintenanceActive && state.user.username !== "ADMIN") return;
    if (mode === "speed") {
      const ban = getActiveBanInfo();
      if (ban) {
        alert(`🚫 Tài khoản đang bị khóa Đấu Trường Tốc Độ (Vi phạm Tool/Auto-click Cấp ${ban.level}).\nThời gian còn lại: ${formatRemainingBan(ban.until)}`);
        showView("home");
        renderHome();
        return;
      }
    }
    cheatWarnings = 0;
    lastAnswerAt = 0;
    clickCoords = [];
    answerIntervals = [];
    macroCheckPending = false;
    shieldActive = false;
    session = {
      mode,
      questions: shuffle(questions).map(shuffleMcqItem),
      index: 0,
      score: 0,
      correctCount: 0,
      streak: 0,
      answered: false,
      usedFifty: false,
      usedFreeze: false,
      hearts: 3,
      startedAt: Date.now(),
      botFlagged: false,
      timerId: null,
      timeLeft: 30,
      reviewLog: [],
      lastSetup: { mode, questions }
    };

    showView("quiz");
    updateArenaPowerups();
    if ($("#btn-finish-quiz-now")) {
      $("#btn-finish-quiz-now").style.display = (mode === "speed" || mode === "survival") ? "inline-flex" : "none";
    }
    $("#quiz-timer").style.display = (mode === "speed" || mode === "survival") ? "inline-block" : "none";
    if (mode === "survival") {
      $("#quiz-timer").textContent = "❤️❤️❤️";
    } else if (mode === "speed") {
      $("#quiz-timer").textContent = `⏱ ${session.timeLeft}s`;
      session.timerId = setInterval(() => {
        session.timeLeft--;
        $("#quiz-timer").textContent = `⏱ ${Math.max(0, session.timeLeft)}s`;
        if (session.timeLeft <= 0) {
          finishMcqSession();
        }
      }, 1000);
    }
    renderMcqQuestion();
  }

  function renderMcqQuestion() {
    const q = session.questions[session.index];
    if (!q) {
      if (session.mode === "speed" || session.mode === "survival") {
        // Loop shuffled questions with shuffled options
        session.questions = shuffle(DATA.mcq.filter((x) => x.grade === state.grade)).map(shuffleMcqItem);
        session.index = 0;
        return renderMcqQuestion();
      }
      return finishMcqSession();
    }

    session.answered = false;
    const total = session.questions.length;
    $("#quiz-progress-text").textContent =
      session.mode === "speed" ? `Câu ${session.correctCount + session.reviewLog.length + 1}` : `Câu ${session.index + 1} / ${total}`;
    $("#quiz-progress-fill").style.width =
      session.mode === "speed" ? "100%" : `${((session.index + 1) / total) * 100}%`;
    $("#quiz-score-display").textContent = `${session.score} điểm`;

    if (session.streak >= 2) {
      $("#quiz-combo").style.display = "inline-block";
      const mult = Math.min(4, Math.floor(session.streak / 2) + 1);
      $("#quiz-combo").textContent = `🔥 Combo x${mult} (${session.streak})`;
    } else {
      $("#quiz-combo").style.display = "none";
    }

    $("#q-badge-lesson").textContent = `Bài ${q.lesson}`;
    $("#q-badge-level").textContent = levelLabel(q.level);
    $("#q-text").textContent = q.question;

    if (q.code) {
      $("#q-code").style.display = "block";
      $("#q-code code").textContent = q.code;
    } else {
      $("#q-code").style.display = "none";
    }

    const keys = ["A", "B", "C", "D"];
    const optsWrap = $("#q-options");
    optsWrap.innerHTML = "";
    q.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.innerHTML = `<span class="option-key">${keys[idx]}</span><span>${escapeHtml(opt)}</span>`;
      btn.addEventListener("click", (ev) => handleMcqAnswer(idx, ev));
      optsWrap.appendChild(btn);
    });

    $("#q-feedback").style.display = "none";
    $("#btn-next-question").style.display = "none";
  }

  function handleMcqAnswer(chosenIdx, ev) {
    if (session.answered || macroCheckPending) return;
    if (ev && ev.isTrusted === false) {
      session.botFlagged = true;
      session.score = 0;
      applyToolBan();
      showCheatToast(`🚫 Phát hiện Tool/Auto-click! Hủy điểm & Khóa Tốc Độ Cấp ${state.banLevel || 1} (${formatRemainingBan(state.banUntil || 0)}).`);
      finishMcqSession();
      return;
    }
    const now = Date.now();
    if (now - lastAnswerAt < 450) return; // Chống auto-clicker / spam
    if (lastAnswerAt > 0) {
      answerIntervals.push(now - lastAnswerAt);
      if (answerIntervals.length > 15) answerIntervals.shift();
      if (session.mode === "speed" && answerIntervals.length >= 15) {
        const mean = answerIntervals.reduce((a, b) => a + b, 0) / answerIntervals.length;
        const variance = answerIntervals.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / answerIntervals.length;
        if (Math.sqrt(variance) < 30) {
          session.botFlagged = true;
          session.score = 0;
          applyToolBan();
          showCheatToast(`🚫 Phát hiện nhịp bấm Macro đều như robot! Hủy điểm & Khóa Cấp ${state.banLevel || 1}.`);
          finishMcqSession();
          return;
        }
      }
    }
    if (ev && typeof ev.clientX === "number" && (ev.clientX > 0 || ev.clientY > 0)) {
      clickCoords.push({ x: ev.clientX, y: ev.clientY });
      if (clickCoords.length > 12) clickCoords.shift();
      if (session.mode === "speed" && clickCoords.length >= 12) {
        const base = clickCoords[0];
        const sameCount = clickCoords.filter((p) => Math.abs(p.x - base.x) <= 2 && Math.abs(p.y - base.y) <= 2).length;
        if (sameCount >= 10) {
          session.botFlagged = true;
          session.score = 0;
          applyToolBan();
          showCheatToast(`🚫 Phát hiện Macro click cố định 1 tọa độ! Hủy điểm & Khóa Cấp ${state.banLevel || 1}.`);
          finishMcqSession();
          return;
        }
      }
    }
    lastAnswerAt = now;
    session.answered = true;

    const q = session.questions[session.index];
    const isCorrect = chosenIdx === q.answer;
    const btns = $$("#q-options .option-btn");

    btns.forEach((b, i) => {
      b.disabled = true;
      if (i === q.answer) b.classList.add("correct");
      else if (i === chosenIdx && !isCorrect) b.classList.add("wrong");
    });

    if (isCorrect) {
      playTone("ok");
      session.streak++;
      session.correctCount++;
      if (session.streak > state.bestStreak) state.bestStreak = session.streak;
      const mult = Math.min(4, Math.floor(session.streak / 2) + 1);
      session.score += 10 * mult;

      if (!state.masteredMcq.includes(q.id)) state.masteredMcq.push(q.id);
      state.wrongMcq = state.wrongMcq.filter((id) => id !== q.id);

      if (session.mode === "speed") {
        session.timeLeft += 3;
        $("#quiz-timer").textContent = `⏱ ${session.timeLeft}s`;
      }
    } else {
      playTone("err");
      if (shieldActive) {
        shieldActive = false; // Khiên bảo vệ Combo 1 lần!
      } else {
        session.streak = 0;
      }
      if (!state.wrongMcq.includes(q.id)) state.wrongMcq.push(q.id);
      if (session.mode === "speed") {
        session.timeLeft = Math.max(0, session.timeLeft - 2);
        $("#quiz-timer").textContent = `⏱ ${session.timeLeft}s`;
      }
      if (session.mode === "survival") {
        session.hearts = Math.max(0, session.hearts - 1);
        $("#quiz-timer").textContent = "❤️".repeat(session.hearts) + "🖤".repeat(3 - session.hearts);
      }
    }

    session.reviewLog.push({ q, chosenIdx, isCorrect });
    $("#quiz-score-display").textContent = `${session.score} điểm`;

    const fb = $("#q-feedback");
    fb.style.display = "block";
    fb.className = `feedback-box ${isCorrect ? "ok" : "err"}`;
    fb.innerHTML = `<strong>${isCorrect ? "✅ Chính xác!" : "❌ Chưa đúng!"}</strong> ${escapeHtml(q.explanation)}`;

    const qCard = $("#question-card");
    qCard.classList.remove("card-pop", "card-shake");
    void qCard.offsetWidth;
    qCard.classList.add(isCorrect ? "card-pop" : "card-shake");

    saveState();

    if (session.mode === "speed") {
      setTimeout(() => {
        if (session.timeLeft > 0) {
          session.index++;
          if (session.reviewLog.length > 0 && session.reviewLog.length % 40 === 0) {
            triggerAntiMacroCheck(() => renderMcqQuestion());
          } else {
            renderMcqQuestion();
          }
        }
      }, 650);
    } else if (session.mode === "survival" && session.hearts <= 0) {
      setTimeout(finishMcqSession, 800);
    } else {
      $("#btn-next-question").style.display = "inline-flex";
      $("#btn-next-question").textContent =
        (session.mode !== "survival" && session.index + 1 >= session.questions.length) ? "Xem kết quả 🏆" : "Câu tiếp theo →";
    }
  }

  function finishMcqSession() {
    clearTimers();
    const total = session.reviewLog.length || 1;
    const avgMs = (Date.now() - (session.startedAt || Date.now())) / total;
    if (session.mode === "speed" && total >= 15 && avgMs < 750) {
      if (!session.botFlagged) {
        session.botFlagged = true;
        applyToolBan();
        showCheatToast(`🚫 Phát hiện tốc độ bất thường (Tool/Auto-click)! Khóa Tốc Độ Cấp ${state.banLevel || 1}.`);
      }
      session.score = 0;
    }
    const acc = Math.round((session.correctCount / total) * 100);
    let earnedXp = session.correctCount * 15 + (acc >= 80 ? 30 : 0);
    ensureTodayDaily();
    if (session.mode === "speed" && !state.daily.speed) {
      state.daily.speed = true;
      earnedXp += 50;
    } else if (session.mode !== "speed" && !state.daily.practice) {
      state.daily.practice = true;
      earnedXp += 50;
    }
    state.xp += earnedXp;
    if (session.mode === "speed") {
      lastLocalSpeedUpdateAt = Date.now();
      state.speedTotal = Math.max(state.speedTotal || 0, session.score);
      if (state.user.name) {
        const lb = state.leaderboard[state.grade] || [];
        const fullName = `${state.user.name} (${state.user.className})`;
        const existing = lb.find((x) => x.name === fullName);
        if (existing) existing.score = Math.max(existing.score, session.score);
        else lb.push({ name: fullName, className: state.user.className, score: session.score });
        lb.sort((a, b) => b.score - a.score);
        state.leaderboard[state.grade] = lb.slice(0, 10);
      }
    }
    saveState();
    updateTopbarStats();

    const modeLabel = (session.mode === "speed" ? "Tốc độ 30s" : session.mode === "survival" ? "Sinh tồn (3 tim)" : session.mode === "wrong" ? "Ôn câu sai" : "Luyện tập") +
      (session.botFlagged ? " (⚠️ Nghi vấn Tool/Auto-click)" : "") +
      (cheatWarnings > 0 ? ` (⚠️ Rời tab ${cheatWarnings} lần)` : "");
    recordResultLog(modeLabel, `${session.score}đ`, acc);

    if (acc >= 75 || session.mode === "speed") {
      playTone("win");
      launchConfetti();
    }

    if (blurGraceTimer) { clearTimeout(blurGraceTimer); blurGraceTimer = null; }
    suppressAntiCheatUntil = Date.now() + 1500;
    showView("result");
    exitFullscreenSafe();
    cheatWarnings = 0;
    $("#res-emoji").textContent = acc >= 80 ? "🏆" : acc >= 50 ? "👏" : "💪";
    $("#res-title").textContent =
      session.mode === "speed" ? "Hết giờ Đấu Trường Tốc Độ!" : session.mode === "survival" ? "Kết thúc Sinh Tồn!" : acc >= 80 ? "Tuyệt vời!" : "Hoàn thành lượt ôn tập!";
    $("#res-subtitle").textContent = `Bạn trả lời đúng ${session.correctCount}/${total} câu.`;
    setupLuckyChests(acc);
    $("#res-score").textContent = session.score;
    $("#res-accuracy").textContent = `${acc}%`;
    $("#res-xp").textContent = `+${earnedXp} XP`;
    if ($("#res-total-xp")) $("#res-total-xp").textContent = `${state.xp.toLocaleString("vi-VN")} XP`;
    if ($("#res-speed-total")) {
      const st = state.speedTotal || 0;
      $("#res-speed-total").textContent = st >= 15000
        ? `${st.toLocaleString("vi-VN")}đ (✅ Đạt mốc 15.000 — Đua Top 1!)`
        : `${st.toLocaleString("vi-VN")} / 15.000`;
    }

    $("#res-speed-save").style.display = session.mode === "speed" && !state.user.name ? "flex" : "none";
    $("#res-review-list").innerHTML = session.reviewLog
      .map(
        (item, idx) => `
      <div class="review-item ${item.isCorrect ? "ok" : "err"}">
        <strong>Câu ${idx + 1}:</strong> ${escapeHtml(item.q.question)}<br/>
        <span>${item.isCorrect ? "✅ Đúng" : `❌ Bạn chọn ${["A", "B", "C", "D"][item.chosenIdx]} — Đáp án đúng: ${["A", "B", "C", "D"][item.q.answer]}`}</span>
      </div>`
      )
      .join("");
  }

  // ==================== TRUE / FALSE ARENA ====================
  function startTrueFalse(lessonFilter = "ALL") {
    let pool = DATA.trueFalse.filter((x) => x.grade === state.grade);
    if (lessonFilter !== "ALL") pool = pool.filter((x) => x.lesson === lessonFilter);
    if (!pool.length) {
      alert("Không có câu Đúng/Sai nào cho bài này!");
      return;
    }
    tfSession = { items: shuffle(pool), index: 0, score: 0, answers: {}, checked: false };
    showView("tf");
    renderTfQuestion();
  }

  function renderTfQuestion() {
    const item = tfSession.items[tfSession.index];
    tfSession.answers = {};
    tfSession.checked = false;

    $("#tf-progress-text").textContent = `Tình huống ${tfSession.index + 1} / ${tfSession.items.length}`;
    $("#tf-score-display").textContent = `${tfSession.score} điểm`;
    $("#tf-badge-lesson").textContent = `Bài ${item.lesson}`;
    $("#tf-title").textContent = item.title;
    $("#tf-stem").textContent = item.stem;

    const wrap = $("#tf-items");
    wrap.innerHTML = "";
    item.items.forEach((sub) => {
      const row = document.createElement("div");
      row.className = "tf-row";
      row.dataset.label = sub.label;
      row.innerHTML = `
        <div class="tf-row-main">
          <div class="tf-row-text"><strong>${sub.label})</strong> ${escapeHtml(sub.text)}</div>
          <div class="tf-toggle">
            <button class="tf-btn" data-val="true">Đúng</button>
            <button class="tf-btn" data-val="false">Sai</button>
          </div>
        </div>
        <div class="tf-explain" style="display:none"></div>
      `;
      row.querySelectorAll(".tf-btn").forEach((b) => {
        b.addEventListener("click", () => {
          if (tfSession.checked) return;
          const val = b.dataset.val === "true";
          tfSession.answers[sub.label] = val;
          row.querySelectorAll(".tf-btn").forEach((x) => x.classList.remove("active-true", "active-false"));
          b.classList.add(val ? "active-true" : "active-false");
        });
      });
      wrap.appendChild(row);
    });

    $("#btn-tf-check").style.display = "inline-flex";
    $("#btn-tf-next").style.display = "none";
  }

  function checkTfQuestion() {
    const item = tfSession.items[tfSession.index];
    if (Object.keys(tfSession.answers).length < item.items.length) {
      alert("Bạn hãy chọn Đúng hoặc Sai cho cả 4 ý trước khi kiểm tra nhé!");
      return;
    }
    tfSession.checked = true;
    let right = 0;
    item.items.forEach((sub) => {
      const row = $(`.tf-row[data-label="${sub.label}"]`);
      const exp = row.querySelector(".tf-explain");
      const ok = tfSession.answers[sub.label] === sub.answer;
      if (ok) right++;
      exp.style.display = "block";
      exp.className = `tf-explain ${ok ? "ok" : "err"}`;
      exp.textContent = `${ok ? "✅" : "❌"} ${sub.explanation}`;
    });

    const pts = right === 4 ? 100 : right === 3 ? 50 : right === 2 ? 25 : right === 1 ? 10 : 0;
    tfSession.score += pts;
    state.xp += Math.round(pts / 2);
    saveState();
    playTone(right >= 3 ? "ok" : "err");
    $("#tf-score-display").textContent = `${tfSession.score} điểm`;

    $("#btn-tf-check").style.display = "none";
    $("#btn-tf-next").style.display = "inline-flex";
    $("#btn-tf-next").textContent =
      tfSession.index + 1 >= tfSession.items.length ? "Hoàn thành 🎉" : "Tình huống tiếp theo →";
  }

  // ==================== MOCK EXAM ====================
  let selectedExamMinutes = 45;

  function initExamSetup() {
    $("#exam-time-chips").addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      $$("#exam-time-chips .chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      selectedExamMinutes = parseInt(btn.dataset.mins, 10);
    });

    $("#btn-start-exam").addEventListener("click", startMockExam);
  }

  function startMockExam() {
    if (isMaintenanceActive && state.user.username !== "ADMIN") return;
    cheatWarnings = 0;
    const gradeMcq = shuffle(DATA.mcq.filter((q) => q.grade === state.grade)).slice(0, 18).map(shuffleMcqItem);
    const gradeTf = shuffle(DATA.trueFalse.filter((q) => q.grade === state.grade)).slice(0, 4);
    const gradeEssay = shuffle(DATA.essay.filter((q) => q.grade === state.grade)).slice(0, 2);

    examSession = {
      mcq: gradeMcq,
      tf: gradeTf,
      essay: gradeEssay,
      mcqAns: {},
      tfAns: {},
      essayNotes: {},
      timerId: null,
      timeLeft: selectedExamMinutes * 60
    };

    showView("exam");
    renderExam();

    examSession.timerId = setInterval(() => {
      examSession.timeLeft--;
      const m = String(Math.floor(examSession.timeLeft / 60)).padStart(2, "0");
      const s = String(examSession.timeLeft % 60).padStart(2, "0");
      $("#exam-timer").textContent = `⏱ ${m}:${s}`;
      if (examSession.timeLeft <= 0) submitMockExam();
    }, 1000);
  }

  function renderExam() {
    const container = $("#exam-questions-container");
    container.innerHTML = `<h3 class="exam-part-title">PHẦN I. TRẮC NGHIỆM NHIỀU LỰA CHỌN (18 câu × 0.25đ = 4.5đ)</h3>`;

    const keys = ["A", "B", "C", "D"];
    examSession.mcq.forEach((q, idx) => {
      const block = document.createElement("div");
      block.className = "exam-block";
      block.id = `ex-mcq-${idx}`;
      block.innerHTML = `
        <div class="question-badges">
          <span class="badge badge-lesson">Câu ${idx + 1} • Bài ${q.lesson}</span>
          <span class="badge badge-level">${levelLabel(q.level)}</span>
        </div>
        <p class="question-text" style="font-size:1rem">${escapeHtml(q.question)}</p>
        ${q.code ? `<pre class="code-block"><code>${escapeHtml(q.code)}</code></pre>` : ""}
        <div class="options-list">
          ${q.options
            .map(
              (o, oi) => `
            <button class="option-btn" data-qi="${idx}" data-oi="${oi}">
              <span class="option-key">${keys[oi]}</span><span>${escapeHtml(o)}</span>
            </button>`
            )
            .join("")}
        </div>
      `;
      block.querySelectorAll(".option-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          examSession.mcqAns[idx] = parseInt(btn.dataset.oi, 10);
          block.querySelectorAll(".option-btn").forEach((b) => b.classList.remove("selected"));
          btn.classList.add("selected");
          $(`#pal-mcq-${idx}`).classList.add("answered");
        });
      });
      container.appendChild(block);
    });

    container.innerHTML += `<h3 class="exam-part-title">PHẦN II. TRẮC NGHIỆM ĐÚNG / SAI (4 câu × 1.0đ = 4.0đ)</h3>`;
    // Re-attach MCQ listeners after innerHTML +=
    rebindExamMcq(container);

    examSession.tf.forEach((tf, idx) => {
      const block = document.createElement("div");
      block.className = "exam-block";
      block.id = `ex-tf-${idx}`;
      block.innerHTML = `
        <div class="question-badges"><span class="badge badge-lesson">Câu ${idx + 1} • Bài ${tf.lesson}</span></div>
        <h4 class="tf-title">${escapeHtml(tf.title)}</h4>
        <p class="tf-stem">${escapeHtml(tf.stem)}</p>
        <div class="tf-items">
          ${tf.items
            .map(
              (sub) => `
            <div class="tf-row">
              <div class="tf-row-main">
                <div class="tf-row-text"><strong>${sub.label})</strong> ${escapeHtml(sub.text)}</div>
                <div class="tf-toggle">
                  <button class="tf-btn" data-tfi="${idx}" data-sub="${sub.label}" data-val="true">Đúng</button>
                  <button class="tf-btn" data-tfi="${idx}" data-sub="${sub.label}" data-val="false">Sai</button>
                </div>
              </div>
            </div>`
            )
            .join("")}
        </div>
      `;
      block.querySelectorAll(".tf-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.val === "true";
          const sub = btn.dataset.sub;
          if (!examSession.tfAns[idx]) examSession.tfAns[idx] = {};
          examSession.tfAns[idx][sub] = val;
          const row = btn.closest(".tf-row");
          row.querySelectorAll(".tf-btn").forEach((x) => x.classList.remove("active-true", "active-false"));
          btn.classList.add(val ? "active-true" : "active-false");
          if (Object.keys(examSession.tfAns[idx]).length === 4) {
            $(`#pal-tf-${idx}`).classList.add("answered");
          }
        });
      });
      container.appendChild(block);
    });

    const essayTitle = document.createElement("h3");
    essayTitle.className = "exam-part-title";
    essayTitle.textContent = "PHẦN III. TỰ LUẬN (2 câu = 1.5đ — Tự trình bày & đối chiếu đáp án)";
    container.appendChild(essayTitle);

    examSession.essay.forEach((es, idx) => {
      const block = document.createElement("div");
      block.className = "exam-block";
      block.id = `ex-essay-${idx}`;
      block.innerHTML = `
        <div class="question-badges"><span class="badge badge-lesson">Bài ${idx + 1} • Bài ${es.lesson}</span></div>
        <h4 style="margin-bottom:8px">${escapeHtml(es.title)}</h4>
        <pre class="fc-prompt">${escapeHtml(es.prompt)}</pre>
        <textarea class="fc-textarea" placeholder="Nhập câu trả lời của bạn..." data-esi="${idx}"></textarea>
      `;
      block.querySelector("textarea").addEventListener("input", (e) => {
        examSession.essayNotes[idx] = e.target.value;
        $(`#pal-essay-${idx}`).classList.toggle("answered", e.target.value.trim().length > 0);
      });
      container.appendChild(block);
    });

    // Render Palette
    $("#palette-mcq").innerHTML = examSession.mcq
      .map((_, i) => `<button class="pal-btn" id="pal-mcq-${i}" onclick="document.getElementById('ex-mcq-${i}').scrollIntoView({behavior:'smooth'})">${i + 1}</button>`)
      .join("");
    $("#palette-tf").innerHTML = examSession.tf
      .map((_, i) => `<button class="pal-btn" id="pal-tf-${i}" onclick="document.getElementById('ex-tf-${i}').scrollIntoView({behavior:'smooth'})">${i + 1}</button>`)
      .join("");
    $("#palette-essay").innerHTML = examSession.essay
      .map((_, i) => `<button class="pal-btn" id="pal-essay-${i}" onclick="document.getElementById('ex-essay-${i}').scrollIntoView({behavior:'smooth'})">${i + 1}</button>`)
      .join("");
  }

  function rebindExamMcq(container) {
    examSession.mcq.forEach((q, idx) => {
      const block = container.querySelector(`#ex-mcq-${idx}`);
      block.querySelectorAll(".option-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          examSession.mcqAns[idx] = parseInt(btn.dataset.oi, 10);
          block.querySelectorAll(".option-btn").forEach((b) => b.classList.remove("selected"));
          btn.classList.add("selected");
          $(`#pal-mcq-${idx}`).classList.add("answered");
        });
      });
    });
  }

  function submitMockExam() {
    clearTimers();
    let mcqCorrect = 0;
    const reviewHtml = [];

    examSession.mcq.forEach((q, idx) => {
      const chosen = examSession.mcqAns[idx];
      const ok = chosen === q.answer;
      if (ok) mcqCorrect++;
      reviewHtml.push(`
        <div class="review-item ${ok ? "ok" : "err"}">
          <strong>Phần I - Câu ${idx + 1}:</strong> ${escapeHtml(q.question)}<br/>
          ${ok ? "✅ Chính xác (+0.25đ)" : `❌ Đáp án đúng: ${["A", "B", "C", "D"][q.answer]}. ${escapeHtml(q.options[q.answer])}`}
        </div>
      `);
    });

    const mcqScore = mcqCorrect * 0.25;
    let tfScore = 0;
    const tfScale = { 0: 0, 1: 0.1, 2: 0.25, 3: 0.5, 4: 1.0 };

    examSession.tf.forEach((tf, idx) => {
      const ans = examSession.tfAns[idx] || {};
      let right = 0;
      tf.items.forEach((sub) => {
        if (ans[sub.label] === sub.answer) right++;
      });
      const pts = tfScale[right];
      tfScore += pts;
      reviewHtml.push(`
        <div class="review-item ${right >= 3 ? "ok" : "err"}">
          <strong>Phần II - Câu ${idx + 1} (${escapeHtml(tf.title)}):</strong> Đúng ${right}/4 ý (+${pts.toFixed(2)}đ)
        </div>
      `);
    });

    examSession.essay.forEach((es, idx) => {
      reviewHtml.push(`
        <div class="review-item ok">
          <strong>Phần III - Tự luận ${idx + 1} (${escapeHtml(es.title)}):</strong><br/>
          <em>Bài làm của bạn:</em> ${escapeHtml(examSession.essayNotes[idx] || "(Chưa nhập)")}<br/>
          <strong>Gợi ý đáp án:</strong><br/>
          ${es.answers.map((a) => escapeHtml(a)).join("<br/>")}
        </div>
      `);
    });

    const objectiveScore = +(mcqScore + tfScore).toFixed(2);
    const examAcc = Math.round((objectiveScore / 8.5) * 100);
    const earnedXp = Math.round(objectiveScore * 20);
    state.xp += earnedXp;
    saveState();
    updateTopbarStats();
    recordResultLog("Thi thử Cuối kì" + (cheatWarnings > 0 ? ` (⚠️ Rời tab ${cheatWarnings} lần)` : ""), `${objectiveScore}/8.5đ`, examAcc);

    playTone("win");
    launchConfetti();

    if (blurGraceTimer) { clearTimeout(blurGraceTimer); blurGraceTimer = null; }
    suppressAntiCheatUntil = Date.now() + 1500;
    showView("result");
    exitFullscreenSafe();
    cheatWarnings = 0;
    $("#res-emoji").textContent = "📝";
    $("#res-title").textContent = "Đã nộp bài Thi Thử!";
    $("#res-subtitle").textContent = `Điểm Trắc nghiệm: ${mcqScore.toFixed(2)}đ • Điểm Đúng/Sai: ${tfScore.toFixed(2)}đ (Chưa tính 1.5đ Tự luận tự chấm).`;
    $("#res-score").textContent = `${objectiveScore} / 8.5đ`;
    $("#res-accuracy").textContent = `${Math.round((objectiveScore / 8.5) * 100)}%`;
    $("#res-xp").textContent = `+${earnedXp} XP`;
    if ($("#res-total-xp")) $("#res-total-xp").textContent = `${state.xp.toLocaleString("vi-VN")} XP`;
    if ($("#res-speed-total")) {
      const st = state.speedTotal || 0;
      $("#res-speed-total").textContent = st >= 15000
        ? `${st.toLocaleString("vi-VN")}đ (✅ Đạt mốc 15.000 — Đua Top 1!)`
        : `${st.toLocaleString("vi-VN")} / 15.000`;
    }
    $("#res-speed-save").style.display = "none";
    setupLuckyChests(examAcc);
    $("#res-review-list").innerHTML = reviewHtml.join("");
  }

  // ==================== FLASHCARD & WRONG QUESTIONS ====================
  function openFlashcardView() {
    fcSession.essays = DATA.essay.filter((e) => e.grade === state.grade);
    fcSession.index = 0;
    showView("flashcard");
    renderFlashcard();
    renderWrongList();
  }

  const ESSAY_KEYWORDS = {
    "TL-14": ["INSERT INTO", "VALUES", "UPDATE", "SET", "WHERE", "SELECT", "FROM", "GRANT"],
    "TL-17": ["int", "4", "class", "SyntaxError", "gán"],
    "TL-18": ["float(input", "str", "2 * 3.14 * r", "print("]
  };

  function renderFlashcard() {
    const es = fcSession.essays[fcSession.index];
    $("#fc-counter").textContent = `Thẻ ${fcSession.index + 1} / ${fcSession.essays.length}`;
    $("#fc-lesson").textContent = `Bài ${es.lesson}`;
    const isMastered = state.masteredEssay.includes(es.id);
    $("#fc-status").textContent = isMastered ? "✅ Đã thuộc" : "Chưa thuộc";
    $("#fc-title").textContent = es.title;
    $("#fc-prompt").textContent = es.prompt;
    $("#fc-user-note").value = "";
    $("#fc-answer-box").style.display = "none";
    $("#fc-kw-feedback").style.display = "none";
    $("#fc-check-keywords").style.display = ESSAY_KEYWORDS[es.id] ? "inline-flex" : "none";
    $("#fc-answers-list").innerHTML = es.answers.map((a) => `<li>${escapeHtml(a)}</li>`).join("");
  }

  function renderWrongList() {
    const gradeMcq = DATA.mcq.filter((q) => q.grade === state.grade);
    const wrongItems = gradeMcq.filter((q) => state.wrongMcq.includes(q.id));
    $("#fc-wrong-badge").textContent = wrongItems.length;
    const list = $("#wrong-list");
    if (!wrongItems.length) {
      list.innerHTML = `<p class="muted">Tuyệt vời! Bạn chưa có câu hỏi nào làm sai trong khối này.</p>`;
      $("#btn-practice-wrong").style.display = "none";
    } else {
      $("#btn-practice-wrong").style.display = "inline-flex";
      list.innerHTML = wrongItems
        .map(
          (q) => `
        <div class="wrong-item">
          <strong>[Bài ${q.lesson}]</strong> ${escapeHtml(q.question)}<br/>
          <small style="color:var(--success)">Đáp án đúng: ${["A", "B", "C", "D"][q.answer]}. ${escapeHtml(q.options[q.answer])}</small>
        </div>`
        )
        .join("");
    }
  }

  let chestOpened = false;

  function setupLuckyChests(acc) {
    const box = $("#lucky-chest-box");
    if (!box) return;
    if (acc < 80) {
      box.style.display = "none";
      return;
    }
    chestOpened = false;
    box.style.display = "block";
    $("#chest-reward-msg").textContent = "";
    $$("#chests-row .chest-btn").forEach((b, i) => {
      b.disabled = false;
      b.classList.remove("opened");
      b.innerHTML = `🎁<span>Rương ${i + 1}</span>`;
    });
  }

  // ==================== WIRE EVENTS ====================
  function init() {
    renderHome();
    initSetupListeners();
    initExamSetup();

    // Grade switcher
    $$(".grade-pill[data-grade]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.grade = btn.dataset.grade;
        saveState();
        renderHome();
      });
    });

    $("#btn-home").addEventListener("click", () => {
      showView("home");
      renderHome();
    });

    $$("[data-back='home']").forEach((btn) => {
      btn.addEventListener("click", () => {
        showView("home");
        renderHome();
      });
    });

    $("#btn-sound").addEventListener("click", () => {
      state.sound = !state.sound;
      saveState();
      $("#btn-sound").textContent = state.sound ? "🔊" : "🔇";
    });

    const bgmBtn = $("#btn-bgm");
    const bgmAudio = $("#bgm-audio");
    if (bgmBtn && bgmAudio) {
      let bgmPlaying = false;
      bgmAudio.volume = 0.35;
      bgmBtn.addEventListener("click", () => {
        if (bgmPlaying) {
          bgmAudio.pause();
          bgmPlaying = false;
          bgmBtn.textContent = "🎵";
          bgmBtn.style.opacity = "0.65";
          bgmBtn.title = "Bật nhạc nền Snowman - Sia";
        } else {
          bgmAudio.play().then(() => {
            bgmPlaying = true;
            bgmBtn.textContent = "🎶";
            bgmBtn.style.opacity = "1";
            bgmBtn.title = "Đang phát: Snowman - Sia (Bấm để tắt)";
          }).catch(() => {
            showCheatToast("🎵 Chưa có file snowman.mp3 trong thư mục web (hoặc trình duyệt chặn phát).");
          });
        }
      });
    }

    $("#btn-quick-play").addEventListener("click", () => {
      const pool = shuffle(DATA.mcq.filter((q) => q.grade === state.grade)).slice(0, 10);
      startMcqSession("practice", pool);
    });

    $("#btn-reset-progress").addEventListener("click", () => {
      if (confirm("Bạn có chắc muốn đặt lại toàn bộ điểm XP, tiến độ và bảng vàng?")) {
        state = structuredClone(defaultState);
        saveState();
        renderHome();
      }
    });

    $("#card-mode-practice").addEventListener("click", () => openSetupWithLesson("ALL"));
    $("#card-mode-exam").addEventListener("click", () => showView("exam-setup"));
    $("#card-mode-speed").addEventListener("click", () => {
      const pool = shuffle(DATA.mcq.filter((q) => q.grade === state.grade));
      startMcqSession("speed", pool);
    });
    $("#card-mode-flashcard").addEventListener("click", openFlashcardView);
    $("#card-mode-survival")?.addEventListener("click", () => {
      const pool = shuffle(DATA.mcq.filter((q) => q.grade === state.grade));
      startMcqSession("survival", pool);
    });

    $("#btn-quit-quiz").addEventListener("click", () => {
      if (session.timerId) {
        clearInterval(session.timerId);
        session.timerId = null;
      }
      if (blurGraceTimer) { clearTimeout(blurGraceTimer); blurGraceTimer = null; }
      cheatWarnings = 0;
      suppressAntiCheatUntil = Date.now() + 1500;
      exitFullscreenSafe();
      showView("home");
      renderHome();
    });

    $("#btn-finish-quiz-now")?.addEventListener("click", () => {
      suppressAntiCheatUntil = Date.now() + 10000;
      const ok = confirm(`Bạn chắc chắn muốn kết thúc ngay và chốt ${session.score.toLocaleString("vi-VN")} điểm không?`);
      suppressAntiCheatUntil = Date.now() + 1500;
      if (ok) {
        finishMcqSession();
      }
    });

    $("#btn-next-question").addEventListener("click", () => {
      session.index++;
      renderMcqQuestion();
    });

    $("#btn-tf-check").addEventListener("click", checkTfQuestion);
    $("#btn-tf-next").addEventListener("click", () => {
      if (tfSession.index + 1 >= tfSession.items.length) {
        const maxPts = tfSession.items.length * 100 || 100;
        const acc = Math.round((tfSession.score / maxPts) * 100);
        const earnedXp = Math.round(tfSession.score / 2);
        updateTopbarStats();
        recordResultLog("Đúng/Sai", `${tfSession.score}đ`, acc);
        playTone("win");
        launchConfetti();
        if (blurGraceTimer) { clearTimeout(blurGraceTimer); blurGraceTimer = null; }
    suppressAntiCheatUntil = Date.now() + 1500;
    showView("result");
    exitFullscreenSafe();
    cheatWarnings = 0;
        $("#res-emoji").textContent = acc >= 75 ? "🏆" : "👏";
        $("#res-title").textContent = "Hoàn thành luyện Đúng / Sai!";
        $("#res-subtitle").textContent = `Bạn đã hoàn thành ${tfSession.items.length} tình huống Đúng/Sai.`;
        $("#res-score").textContent = `${tfSession.score}đ`;
        $("#res-accuracy").textContent = `${acc}%`;
        $("#res-xp").textContent = `+${earnedXp} XP`;
        if ($("#res-total-xp")) $("#res-total-xp").textContent = `${state.xp.toLocaleString("vi-VN")} XP`;
        if ($("#res-speed-total")) {
      const st = state.speedTotal || 0;
      $("#res-speed-total").textContent = st >= 15000
        ? `${st.toLocaleString("vi-VN")}đ (✅ Đạt mốc 15.000 — Đua Top 1!)`
        : `${st.toLocaleString("vi-VN")} / 15.000`;
    }
        $("#res-speed-save").style.display = "none";
        setupLuckyChests(acc);
        $("#res-review-list").innerHTML = "";
      } else {
        tfSession.index++;
        renderTfQuestion();
      }
    });

    $("#btn-quit-exam").addEventListener("click", () => {
      suppressAntiCheatUntil = Date.now() + 10000;
      const ok = confirm("Hủy bài thi hiện tại?");
      suppressAntiCheatUntil = Date.now() + 1500;
      if (ok) {
        clearTimers();
        if (blurGraceTimer) { clearTimeout(blurGraceTimer); blurGraceTimer = null; }
        cheatWarnings = 0;
        showView("home");
        renderHome();
      }
    });
    $("#btn-submit-exam").addEventListener("click", () => {
      suppressAntiCheatUntil = Date.now() + 10000;
      const ok = confirm("Nộp bài và xem điểm ngay?");
      suppressAntiCheatUntil = Date.now() + 1500;
      if (ok) submitMockExam();
    });

    // Flashcard tabs & controls
    $$("#fc-tab-switcher .grade-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("#fc-tab-switcher .grade-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const isEssay = btn.dataset.fctab === "essay";
        $("#fc-essay-panel").style.display = isEssay ? "block" : "none";
        $("#fc-wrong-panel").style.display = isEssay ? "none" : "block";
      });
    });

    $("#fc-prev").addEventListener("click", () => {
      fcSession.index = (fcSession.index - 1 + fcSession.essays.length) % fcSession.essays.length;
      renderFlashcard();
    });
    $("#fc-next").addEventListener("click", () => {
      fcSession.index = (fcSession.index + 1) % fcSession.essays.length;
      renderFlashcard();
    });
    $("#fc-toggle-answer").addEventListener("click", () => {
      const box = $("#fc-answer-box");
      box.style.display = box.style.display === "none" ? "block" : "none";
    });
    $("#fc-mark-mastered").addEventListener("click", () => {
      const es = fcSession.essays[fcSession.index];
      if (!state.masteredEssay.includes(es.id)) {
        state.masteredEssay.push(es.id);
        state.xp += 20;
        saveState();
        updateTopbarStats();
        playTone("ok");
      }
      renderFlashcard();
      $("#fc-status").textContent = "✅ Đã thuộc (+20 XP)";
    });

    $("#btn-practice-wrong").addEventListener("click", () => {
      const pool = DATA.mcq.filter((q) => q.grade === state.grade && state.wrongMcq.includes(q.id));
      if (pool.length) startMcqSession("wrong", shuffle(pool));
    });

    $("#btn-save-speed").addEventListener("click", () => {
      const name = $("#speed-player-name").value.trim() || "Học sinh ẩn danh";
      const lb = state.leaderboard[state.grade] || [];
      lb.push({ name, score: session.score, correct: session.correctCount });
      lb.sort((a, b) => b.score - a.score);
      state.leaderboard[state.grade] = lb.slice(0, 10);
      saveState();
      $("#res-speed-save").style.display = "none";
      alert("Đã lưu kỷ lục lên Bảng Vàng!");
    });

    $("#btn-res-retry").addEventListener("click", () => {
      if (session.lastSetup) {
        startMcqSession(session.lastSetup.mode, shuffle(session.lastSetup.questions));
      } else {
        showView("home");
        renderHome();
      }
    });

    // Keyboard shortcuts for quiz
    document.addEventListener("keydown", (e) => {
      if (!$("#view-quiz").classList.contains("active")) return;
      const map = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
      const k = e.key.toLowerCase();
      if (k in map && !session.answered) {
        handleMcqAnswer(map[k]);
      } else if ((e.key === "Enter" || e.key === " ") && session.answered && session.mode !== "speed") {
        e.preventDefault();
        session.index++;
        renderMcqQuestion();
      }
    });

    // Lucky Chests (tối đa 5 thẻ mỗi loại; nếu đầy thì quy đổi +50 XP)
    $$("#chests-row .chest-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (chestOpened) return;
        chestOpened = true;
        state.powerups = state.powerups || { fifty: 0, freeze: 0, shield: 0 };
        const givePu = (k, label) => {
          if ((state.powerups[k] || 0) >= 5) {
            state.xp += 50;
            return `${label} đã đầy (5/5) → Đổi +50 XP`;
          }
          state.powerups[k] = (state.powerups[k] || 0) + 1;
          return label;
        };
        const rewards = [
          { label: "+30 XP", icon: "⭐", fn: () => { state.xp += 30; return "+30 XP"; } },
          { label: "+60 XP", icon: "💎", fn: () => { state.xp += 60; return "+60 XP"; } },
          { label: "+1 Thẻ 50/50", icon: "✂️", fn: () => givePu("fifty", "+1 Thẻ 50/50") },
          { label: "+1 Thẻ +5s", icon: "❄️", fn: () => givePu("freeze", "+1 Thẻ +5s") },
          { label: "+1 Khiên Combo", icon: "🛡️", fn: () => givePu("shield", "+1 Khiên Combo") }
        ];
        const r = rewards[Math.floor(Math.random() * rewards.length)];
        const actualLabel = r.fn();
        saveState();
        updateTopbarStats();
        if ($("#res-total-xp")) $("#res-total-xp").textContent = `${state.xp.toLocaleString("vi-VN")} XP`;
        btn.classList.add("opened");
        btn.innerHTML = `${r.icon}<span>${actualLabel}</span>`;
        $$("#chests-row .chest-btn").forEach((b) => { b.disabled = true; });
        $("#chest-reward-msg").textContent = `🎉 Bạn đã trúng phần thưởng: ${actualLabel}!`;
        playTone("win");
      });
    });

    // Share result card for Zalo
    $("#btn-share-result")?.addEventListener("click", () => {
      const who = state.user.name ? `${state.user.name} (${state.user.className})` : "Học sinh";
      const scoreTxt = $("#res-score").textContent;
      const accTxt = $("#res-accuracy").textContent;
      const msg =
        `⚡ ĐẤU TRƯỜNG TIN HỌC - THPT MẠC ĐĨNH CHI\n` +
        `👤 ${who}\n` +
        `🎯 Kết quả: ${scoreTxt} (Chính xác ${accTxt})\n` +
        `⭐ Tổng XP: ${state.xp.toLocaleString("vi-VN")} XP | ⚡ Tốc Độ: ${(state.speedTotal || 0).toLocaleString("vi-VN")}đ\n` +
        `🔗 Thi đua tại: https://trongphuc3007.github.io/OnTap_CuoiKi1_TinHoc/`;
      navigator.clipboard?.writeText(msg);
      alert("✅ Đã copy thẻ thành tích! Bạn có thể dán vào nhóm Zalo lớp để khoe ngay.");
    });

    $("#btn-refresh-lb")?.addEventListener("click", fetchOnlineLeaderboard);

    // Leaderboard tab switcher (Cá nhân / Giữa các lớp)
    $$("#lb-tab-switcher .grade-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("#lb-tab-switcher .grade-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentLbTab = btn.dataset.lbtab;
        renderCurrentLeaderboard();
      });
    });

    // Power-up shop (giới hạn tối đa 5 thẻ mỗi loại)
    const PU_COSTS = { fifty: 180, freeze: 250, shield: 300 };
    const MAX_PU = 5;
    $$("#powerup-shop .shop-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.pu;
        const cost = PU_COSTS[key];
        if (!state.powerups) state.powerups = { fifty: 0, freeze: 0, shield: 0 };
        if ((state.powerups[key] || 0) >= MAX_PU) {
          alert(`Bạn đã có tối đa ${MAX_PU} thẻ loại này! Hãy sử dụng bớt trong Đấu Trường Tốc Độ trước khi mua thêm.`);
          return;
        }
        if (state.xp < cost) {
          alert(`Bạn cần ${cost} XP để mua trợ giúp này (hiện có ${state.xp} XP). Hãy làm Luyện tập hoặc Tự luận để kiếm thêm XP nhé!`);
          return;
        }
        state.xp -= cost;
        state.powerups[key] = (state.powerups[key] || 0) + 1;
        saveState();
        updateTopbarStats();
        renderHome();
        playTone("ok");
      });
    });

    // Use power-ups in Speed Run
    $("#use-pu-fifty")?.addEventListener("click", () => {
      if (session.mode !== "speed" || session.answered || session.usedFifty || !state.powerups?.fifty) return;
      state.powerups.fifty--;
      session.usedFifty = true;
      saveState();
      const q = session.questions[session.index];
      const wrongIdxs = shuffle([0, 1, 2, 3].filter((i) => i !== q.answer)).slice(0, 2);
      const btns = $$("#q-options .option-btn");
      wrongIdxs.forEach((wi) => {
        if (btns[wi]) { btns[wi].disabled = true; btns[wi].style.opacity = "0.28"; }
      });
      updateArenaPowerups();
    });

    $("#use-pu-freeze")?.addEventListener("click", () => {
      if (session.mode !== "speed" || session.usedFreeze || !state.powerups?.freeze) return;
      state.powerups.freeze--;
      session.usedFreeze = true;
      session.timeLeft += 5;
      $("#quiz-timer").textContent = `⏱ ${session.timeLeft}s`;
      saveState();
      updateArenaPowerups();
      playTone("ok");
    });

    $("#use-pu-shield")?.addEventListener("click", () => {
      if (session.mode !== "speed" || shieldActive || !state.powerups?.shield) return;
      state.powerups.shield--;
      shieldActive = true;
      saveState();
      updateArenaPowerups();
      playTone("ok");
    });

    // Essay keyword checker
    $("#fc-check-keywords")?.addEventListener("click", () => {
      const es = fcSession.essays[fcSession.index];
      const kws = ESSAY_KEYWORDS[es.id] || [];
      const txt = $("#fc-user-note").value.toLowerCase();
      const missing = kws.filter((k) => !txt.includes(k.toLowerCase()));
      const fb = $("#fc-kw-feedback");
      fb.style.display = "block";
      if (!txt.trim()) {
        fb.className = "feedback-box err";
        fb.textContent = "Bạn hãy gõ câu trả lời vào ô nháp trước khi kiểm tra nhé!";
      } else if (!missing.length) {
        fb.className = "feedback-box ok";
        fb.textContent = "✅ Tuyệt vời! Bài làm của bạn đã có đầy đủ các từ khóa lệnh quan trọng.";
      } else {
        fb.className = "feedback-box err";
        fb.innerHTML = `💡 Bài làm còn thiếu các từ khóa gợi ý: <code>${missing.map(escapeHtml).join("</code>, <code>")}</code>`;
      }
    });

    initAuthAndTeacher();
    initAntiCheat();
    initSnowfall();
    startEventCountdown();
    initMaintenanceGate();
    fetchOnlineLeaderboard();
  }

  function initMaintenanceGate() {
    const overlay = document.getElementById("maintenance-overlay");
    const cdEl = document.getElementById("maint-countdown");
    if (!overlay || !cdEl) return;

    let adminBypass = state.user.username === "ADMIN";
    let remoteMaint = false;
    let remoteMsg = "";
    const APP_VERSION = "20261204_6";

    function getVnClock() {
      const d = new Date(Date.now() + 7 * 3600000);
      return { h: d.getUTCHours(), m: d.getUTCMinutes(), s: d.getUTCSeconds() };
    }

    function updatePreMaintBanner(vn) {
      let banner = document.getElementById("daily-maint-warning-banner");
      if (vn.h === 23 && !remoteMaint && !adminBypass) {
        const remSec = (59 - vn.m) * 60 + (60 - vn.s);
        const mm = String(Math.floor(remSec / 60)).padStart(2, "0");
        const ss = String(remSec % 60).padStart(2, "0");
        if (!banner) {
          banner = document.createElement("div");
          banner.id = "daily-maint-warning-banner";
          banner.style.cssText = "background:linear-gradient(90deg,#991b1b,#dc2626);color:#fff;text-align:center;padding:8px 14px;font-size:0.9rem;font-weight:600;position:sticky;top:0;z-index:9990;box-shadow:0 4px 12px rgba(0,0,0,0.2);";
          document.body.prepend(banner);
        }
        banner.textContent = `⏰ Thông báo: Hệ thống sẽ bảo trì định kỳ từ 00h00 – 01h00 (còn ${mm}:${ss}). Hãy bấm 🏁 Kết điểm trước 00h00!`;
      } else if (banner) {
        banner.remove();
      }
    }

    function showUpdateBanner() {
      if (document.getElementById("update-reload-banner")) return;
      const bar = document.createElement("div");
      bar.id = "update-reload-banner";
      bar.style.cssText = "position:fixed;bottom:16px;left:50%;transform:translateX(-50%);z-index:99997;background:#1e293b;color:#fff;padding:12px 18px;border-radius:14px;border:2px solid #facc15;box-shadow:0 12px 32px rgba(0,0,0,0.35);display:flex;align-items:center;gap:12px;max-width:92vw;flex-wrap:wrap;justify-content:center;";
      bar.innerHTML = `<span style="font-size:0.92rem;">🔔 <strong>Đã có bản cập nhật bảo mật mới!</strong> Hãy tải lại trang để điểm được ghi nhận.</span><button id="btn-force-reload-now" class="btn btn-primary btn-sm">🔄 Tải lại ngay</button>`;
      document.body.appendChild(bar);
      document.getElementById("btn-force-reload-now")?.addEventListener("click", () => window.location.reload());
    }

    function updateGate() {
      const now = Date.now();
      const vn = getVnClock();
      const isDailyMaint = vn.h === 0;
      const effectiveMaint = remoteMaint || isDailyMaint;
      updatePreMaintBanner(vn);

      if ((now >= EVENT_START_MS && !effectiveMaint) || adminBypass) {
        isMaintenanceActive = false;
        overlay.style.display = "none";
        return;
      }
      if (state.user.name && state.user.username !== "ADMIN") {
        state.user = { name: "", className: "", username: "" };
        clearTimers();
        if (blurGraceTimer) { clearTimeout(blurGraceTimer); blurGraceTimer = null; }
        try { document.getElementById("bgm-audio")?.pause(); } catch {}
        exitFullscreenSafe();
        saveState();
        showView("login");
      }
      isMaintenanceActive = effectiveMaint && !adminBypass;
      overlay.style.display = "flex";
      if (remoteMaint) {
        cdEl.textContent = remoteMsg || "🛠️ Hệ thống đang bảo trì tạm thời!";
        return;
      }
      if (isDailyMaint) {
        const remSec = (59 - vn.m) * 60 + (60 - vn.s);
        const mm = String(Math.floor(remSec / 60)).padStart(2, "0");
        const ss = String(remSec % 60).padStart(2, "0");
        cdEl.textContent = `🛠️ Bảo trì định kỳ hằng ngày (00h00 – 01h00) • Mở lại sau: ${mm}:${ss}`;
        return;
      }
      const diff = EVENT_START_MS - now;
      const hrs = String(Math.floor(diff / 3600000)).padStart(2, "0");
      const mins = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
      const secs = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
      cdEl.textContent = `⏳ Mở lại sau: ${hrs}:${mins}:${secs}`;
    }

    async function checkRemoteStatus() {
      let fileMaint = false;
      let fileMsg = "";
      try {
        const res = await fetch(`status.json?t=${Date.now()}`, { cache: "no-store" });
        if (res.ok) {
          const st = await res.json();
          fileMaint = Boolean(st && st.maintenance);
          fileMsg = (st && st.message) || "";
          if (st && st.minVersion && st.minVersion !== APP_VERSION) {
            showUpdateBanner();
          }
        }
      } catch {}

      let sheetResponded = false;
      let sheetMaint = false;
      let sheetMsg = "";
      const url = state.sheetUrl || DEFAULT_SHEET_URL;
      if (url) {
        try {
          const res = await fetch(`${url}?action=status&t=${Date.now()}`);
          if (res.ok) {
            const st = await res.json();
            if (st && !Array.isArray(st) && typeof st.maintenance === "boolean") {
              sheetResponded = true;
              sheetMaint = st.maintenance;
              sheetMsg = st.message || "";
              if (st.unbans) {
                state.unbansMap = st.unbans;
                if (state.user.name) {
                  const uAt = Number(st.unbans[`${state.user.name}__${state.user.className}`] || 0);
                  if (uAt > (state.lastBanAt || 0) && (state.banLevel || 0) > 0) {
                    state.banLevel = 0;
                    state.banUntil = 0;
                    state.lastBanAt = 0;
                    saveState();
                  }
                }
              }
            }
          }
        } catch {}
      }

      remoteMaint = sheetResponded ? sheetMaint : fileMaint;
      remoteMsg = sheetResponded ? sheetMsg : fileMsg;
      updateGate();
    }

    updateGate();
    checkRemoteStatus();
    setInterval(updateGate, 1000);
    setInterval(checkRemoteStatus, 10000);

    document.getElementById("btn-maint-admin")?.addEventListener("click", () => {
      const pass = prompt("Nhập mật khẩu ADMIN để vào quan sát giao diện:");
      if (!pass) return;
      const ADMIN_HASH = "be0dab08880aa7f935f580dafafc4652b2019136092ce55f0547b3910af9de8b";
      if (sha256(`MDC2026:ADMIN:${pass.trim()}`) === ADMIN_HASH) {
        adminBypass = true;
        state.user = { name: "ADMIN (Quan sát)", className: "GV", username: "ADMIN" };
        saveState();
        updateGate();
        showView("home");
        renderHome();
      } else {
        alert("❌ Sai mật khẩu ADMIN!");
      }
    });
  }

  function startEventCountdown() {
    const el = $("#event-countdown");
    if (!el) return;
    const EVENT_END_MS = new Date("2026-12-13T23:59:59+07:00").getTime();
    function tick() {
      const now = Date.now();
      if (now < EVENT_START_MS) {
        const diff = EVENT_START_MS - now;
        const h = Math.floor(diff / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        el.textContent = `⏳ Mở giải sau ${h}g ${m}p`;
      } else if (now <= EVENT_END_MS) {
        const diff = EVENT_END_MS - now;
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        el.textContent = `🔥 ĐANG DIỄN RA • Còn ${d} ngày ${h}g`;
      } else {
        el.textContent = "🏁 Sự kiện đã kết thúc";
      }
    }
    tick();
    setInterval(tick, 60000);
  }

  function initSnowfall() {
    const canvas = document.getElementById("snow-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });
    const flakes = Array.from({ length: 42 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.5 + Math.random() * 3,
      vy: 0.5 + Math.random() * 1.1,
      vx: (Math.random() - 0.5) * 0.5,
      a: 0.35 + Math.random() * 0.45
    }));
    function draw() {
      ctx.clearRect(0, 0, w, h);
      flakes.forEach((f) => {
        f.y += f.vy;
        f.x += f.vx;
        if (f.y > h) { f.y = -6; f.x = Math.random() * w; }
        if (f.x > w) f.x = 0;
        if (f.x < 0) f.x = w;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.a})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    draw();
  }

  function initAntiCheat() {
    const inActiveTest = () =>
      $("#view-quiz").classList.contains("active") ||
      $("#view-tf").classList.contains("active") ||
      $("#view-exam").classList.contains("active");

    document.addEventListener("contextmenu", (e) => {
      if (inActiveTest()) {
        e.preventDefault();
        showCheatToast("⚠️ Không được chuột phải khi đang làm bài!");
      }
    });

    ["copy", "cut", "selectstart", "dragstart"].forEach((evt) => {
      document.addEventListener(evt, (e) => {
        if (inActiveTest() && e.target.tagName !== "TEXTAREA") {
          e.preventDefault();
        }
      });
    });

    document.addEventListener("keydown", (e) => {
      if (!inActiveTest()) return;
      const k = e.key.toLowerCase();
      if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && ["i", "j", "c"].includes(k)) ||
        (e.ctrlKey && ["u", "c", "x", "a", "p"].includes(k))
      ) {
        e.preventDefault();
        showCheatToast("⚠️ Chức năng copy / in / kiểm tra mã nguồn bị khóa khi đang làm bài!");
      }
    });

    let lastCheatAt = 0;
    function handleLeaveScreen() {
      if (!inActiveTest()) return;
      const now = Date.now();
      if (now < suppressAntiCheatUntil) return;
      if (now - lastCheatAt < 2500) return; // Tránh đếm trùng visibilitychange + blur + fullscreenchange
      lastCheatAt = now;
      cheatWarnings++;

      if ($("#view-quiz").classList.contains("active") && session.mode === "speed") {
        if (cheatWarnings >= 3) {
          session.score = 0; // Hủy điểm lượt gian lận sau 3 lần vi phạm
          showCheatToast("🚫 Vi phạm rời màn hình 3 lần — Lượt Tốc Độ bị hủy (0đ)!");
          finishMcqSession();
        } else if (cheatWarnings === 2) {
          session.streak = 0;
          session.timeLeft = Math.max(1, session.timeLeft - 5);
          $("#quiz-timer").textContent = `⏱ ${session.timeLeft}s`;
          showCheatToast("⚠️ Cảnh báo (2/3): Rời màn hình bị trừ -5s và mất Combo!");
        } else {
          showCheatToast("⚠️ Cảnh báo (1/3): Vui lòng không rời màn hình khi đang làm bài!");
        }
      } else if ($("#view-exam").classList.contains("active")) {
        if (cheatWarnings >= 3) {
          showCheatToast("🚫 Rời màn hình 3 lần — Hệ thống tự động nộp bài thi!");
          submitMockExam();
        } else {
          showCheatToast(`⚠️ Cảnh báo Thi Thử (${cheatWarnings}/3): Không rời màn hình khi đang thi!`);
        }
      } else {
        showCheatToast(`⚠️ Cảnh báo chống gian lận: Đã ghi nhận rời màn hình (${cheatWarnings} lần)!`);
      }
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (blurGraceTimer) { clearTimeout(blurGraceTimer); blurGraceTimer = null; }
        handleLeaveScreen();
      }
    });
    window.addEventListener("blur", () => {
      if (!inActiveTest() || Date.now() < suppressAntiCheatUntil) return;
      if (document.hidden) {
        handleLeaveScreen();
        return;
      }
      // Nếu chỉ bấm nhầm ra ngoài / popup thông báo (< 2.5s), không phạt ngay
      if (blurGraceTimer) clearTimeout(blurGraceTimer);
      blurGraceTimer = setTimeout(() => {
        blurGraceTimer = null;
        if (!document.hasFocus() && inActiveTest() && Date.now() >= suppressAntiCheatUntil) {
          handleLeaveScreen();
        }
      }, 2500);
    });
    window.addEventListener("focus", () => {
      if (blurGraceTimer) {
        clearTimeout(blurGraceTimer);
        blurGraceTimer = null;
      }
    });

    initSingleTabGuard();
  }

  function initSingleTabGuard() {
    const TAB_KEY = "tinHocReview_active_tab";
    const TAB_ID = Math.random().toString(36).slice(2) + "_" + Date.now();
    let locked = false;
    let bc = null;

    function showMultiTabLock() {
      if (locked) return;
      locked = true;
      if (session && session.timerId) {
        clearInterval(session.timerId);
        session.timerId = null;
      }
      if (examSession && examSession.timerId) {
        clearInterval(examSession.timerId);
        examSession.timerId = null;
      }
      let overlay = document.getElementById("multi-tab-lock-overlay");
      if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "multi-tab-lock-overlay";
        overlay.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.96);color:#fff;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;";
        overlay.innerHTML = `
          <div style="max-width:440px;background:#1e293b;border:2px solid #ef4444;border-radius:18px;padding:28px 22px;box-shadow:0 20px 50px rgba(0,0,0,0.5);">
            <div style="font-size:2.6rem;margin-bottom:10px;">🚫</div>
            <h2 style="margin:0 0 10px;color:#fca5a5;font-size:1.25rem;">Phát hiện đang mở nhiều tab cùng lúc!</h2>
            <p style="margin:0 0 18px;color:#cbd5e1;font-size:0.95rem;line-height:1.5;">
              Để đảm bảo công bằng khi ôn tập và đua Tốc Độ, hệ thống chỉ cho phép mở <strong>1 tab duy nhất</strong>.<br/>
              Vui lòng đóng các tab khác rồi bấm nút bên dưới.
            </p>
            <button id="btn-retry-single-tab" class="btn btn-primary" style="width:100%;">🔄 Đã đóng tab khác — Thử lại</button>
          </div>`;
        document.body.appendChild(overlay);
        document.getElementById("btn-retry-single-tab").addEventListener("click", () => {
          window.location.reload();
        });
      }
      overlay.style.display = "flex";
    }

    function writeHeartbeat() {
      if (locked) return;
      try {
        localStorage.setItem(TAB_KEY, JSON.stringify({ tabId: TAB_ID, ts: Date.now() }));
      } catch {}
    }

    try {
      const existing = JSON.parse(localStorage.getItem(TAB_KEY) || "null");
      if (existing && existing.tabId !== TAB_ID && Date.now() - existing.ts < 4500) {
        showMultiTabLock();
      }
    } catch {}

    if (typeof BroadcastChannel !== "undefined") {
      try {
        bc = new BroadcastChannel("tinHocReview_tab_lock");
        bc.onmessage = (ev) => {
          const msg = ev.data || {};
          if (!msg.tabId || msg.tabId === TAB_ID) return;
          if (msg.type === "HELLO" && !locked) {
            bc.postMessage({ type: "ALIVE", tabId: TAB_ID });
          } else if (msg.type === "ALIVE") {
            showMultiTabLock();
          }
        };
        if (!locked) bc.postMessage({ type: "HELLO", tabId: TAB_ID });
      } catch {}
    }

    if (!locked) writeHeartbeat();
    const hbTimer = setInterval(() => {
      if (!locked) writeHeartbeat();
    }, 2000);

    window.addEventListener("storage", (e) => {
      if (e.key === TAB_KEY && e.newValue && !locked) {
        try {
          const data = JSON.parse(e.newValue);
          if (data && data.tabId && data.tabId !== TAB_ID && Date.now() - data.ts < 4500) {
            showMultiTabLock();
          }
        } catch {}
      }
    });

    window.addEventListener("beforeunload", () => {
      clearInterval(hbTimer);
      try {
        const cur = JSON.parse(localStorage.getItem(TAB_KEY) || "null");
        if (cur && cur.tabId === TAB_ID) localStorage.removeItem(TAB_KEY);
      } catch {}
      if (bc) bc.close();
    });
  }

  // ==================== AUTH, LOGS & TEACHER DASHBOARD ====================
  function recordResultLog(mode, score, accuracy) {
    if (state.user.username === "ADMIN" || !state.user.name || isMaintenanceActive) return; // Tài khoản quan sát, chưa đăng nhập hoặc đang bảo trì không ghi lên Sheet
    const ts = Date.now();
    const durSec = String(mode).startsWith("Tốc độ ") && session.startedAt
      ? Math.max(1, Math.round((ts - session.startedAt) / 1000))
      : 10;
    const salt = [77,68,67,35,50,48,50,54,64,84,105,110,72,111,99,33,86,50].map((c) => String.fromCharCode(c)).join("");
    const entry = {
      name: state.user.name || "Khách",
      className: state.user.className || "-",
      grade: state.grade,
      mode,
      score,
      accuracy,
      time: new Date().toLocaleString("vi-VN"),
      ts,
      durSec,
      sig: sha256(`${salt}|${state.user.name || "Khách"}|${state.user.className || "-"}|${mode}|${score}|${accuracy}|${ts}|${durSec}`)
    };
    state.logs.unshift(entry);
    state.logs = state.logs.slice(0, 200);
    saveState();

    const url = state.sheetUrl || DEFAULT_SHEET_URL;
    if (url) {
      const sendPost = (retriesLeft) => {
        fetch(url, {
          method: "POST",
          mode: "no-cors",
          keepalive: true,
          headers: { "Content-Type": "text/plain" },
          body: JSON.stringify(entry)
        }).catch(() => {
          if (retriesLeft > 0) setTimeout(() => sendPost(retriesLeft - 1), 2000);
        });
      };
      sendPost(2);
    }
  }

  // Pure-JS SHA-256 (works on both file:// and https://)
  function sha256(ascii) {
    function rightRotate(v, amount) { return (v >>> amount) | (v << (32 - amount)); }
    const mathPow = Math.pow, maxWord = mathPow(2, 32), result = "";
    let words = [], asciiBitLength = ascii.length * 8;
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
    asciiBitLength = bytes.length * 8;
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
      let [a, b, c, d, e, f, g, h] = hash;
      for (let i = 0; i < 64; i++) {
        const S1 = rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25);
        const ch = (e & f) ^ (~e & g);
        const temp1 = (h + S1 + ch + k[i] + w[i]) | 0;
        const S0 = rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + temp1) | 0;
        d = c; c = b; b = a; a = (temp1 + temp2) | 0;
      }
      hash[0] = (hash[0] + a) | 0; hash[1] = (hash[1] + b) | 0;
      hash[2] = (hash[2] + c) | 0; hash[3] = (hash[3] + d) | 0;
      hash[4] = (hash[4] + e) | 0; hash[5] = (hash[5] + f) | 0;
      hash[6] = (hash[6] + g) | 0; hash[7] = (hash[7] + h) | 0;
    }
    return hash.slice(0, 8).map((h) => ("00000000" + (h >>> 0).toString(16)).slice(-8)).join("");
  }

  function initAuthAndTeacher() {
    const rosters = window.CLASS_ROSTERS || {};
    const selClass = $("#sel-student-class");
    const selName = $("#sel-student-name");
    const selGrade = $("#inp-student-grade");
    const rosterNameGroup = $("#roster-name-group");

    function populateClasses() {
      selClass.innerHTML = `<option value="">-- Chọn lớp --</option>`;
      Object.keys(rosters).forEach((cls) => {
        const opt = document.createElement("option");
        opt.value = cls;
        opt.textContent = `${cls} (Tin học ${rosters[cls].grade})`;
        selClass.appendChild(opt);
      });
      const adminOpt = document.createElement("option");
      adminOpt.value = "ADMIN";
      adminOpt.textContent = "🛡️ ADMIN (Quan sát - Giáo viên)";
      selClass.appendChild(adminOpt);
    }

    function populateNames(cls) {
      const passGroup = $("#roster-pass-group");
      const passInput = $("#inp-student-pass");
      $("#student-login-err").style.display = "none";
      if (cls === "ADMIN") {
        rosterNameGroup.style.display = "none";
        selName.required = false;
        passGroup.style.display = "flex";
        passInput.required = true;
        selGrade.disabled = false;
        return;
      }
      rosterNameGroup.style.display = "flex";
      selName.required = true;
      passGroup.style.display = "flex";
      passInput.required = true;

      if (!cls || !rosters[cls]) {
        selGrade.disabled = false;
        selName.innerHTML = `<option value="">-- Chọn lớp trước --</option>`;
        return;
      }
      selGrade.value = rosters[cls].grade;
      selGrade.disabled = true;
      selName.innerHTML = `<option value="">-- Chọn họ và tên (${rosters[cls].students.length} HS) --</option>`;
      rosters[cls].students.forEach((st, idx) => {
        const opt = document.createElement("option");
        opt.value = st.user;
        opt.textContent = `${idx + 1}. ${st.name} (${st.user})`;
        selName.appendChild(opt);
      });
    }

    populateClasses();
    selClass.addEventListener("change", () => populateNames(selClass.value));

    $("#btn-user-menu").addEventListener("click", () => {
      $("#student-login-err").style.display = "none";
      $("#inp-student-pass").value = "";
      if (state.user.username === "ADMIN") {
        selClass.value = "ADMIN";
        populateNames("ADMIN");
      } else if (state.user.className && rosters[state.user.className]) {
        selClass.value = state.user.className;
        populateNames(state.user.className);
        if (state.user.username) selName.value = state.user.username;
      }
      selGrade.value = state.grade;
      showView("login");
    });

    $("#form-student-login").addEventListener("submit", (e) => {
      e.preventDefault();
      const errEl = $("#student-login-err");
      errEl.style.display = "none";
      if (selClass.value === "ADMIN") {
        const enteredPass = $("#inp-student-pass").value.trim();
        const ADMIN_HASH = "be0dab08880aa7f935f580dafafc4652b2019136092ce55f0547b3910af9de8b";
        if (sha256(`MDC2026:ADMIN:${enteredPass}`) !== ADMIN_HASH) {
          errEl.textContent = "❌ Sai mật khẩu ADMIN!";
          errEl.style.display = "block";
          return;
        }
        state.user = { name: "ADMIN (Quan sát)", className: "GV", username: "ADMIN" };
        $("#inp-student-pass").value = "";
      } else {
        const cls = selClass.value;
        const uname = selName.value;
        const stObj = rosters[cls]?.students.find((s) => s.user === uname);
        const enteredPass = $("#inp-student-pass").value.trim();
        if (!stObj || sha256(`MDC2026:${stObj.user}:${enteredPass}`) !== stObj.hash) {
          errEl.textContent = "❌ Sai mật khẩu! Vui lòng nhập đúng mật khẩu 6 số được giáo viên cấp.";
          errEl.style.display = "block";
          return;
        }
        state.user = {
          name: stObj.name,
          className: cls,
          username: stObj.user
        };
        selGrade.value = rosters[cls].grade;
        $("#inp-student-pass").value = "";
      }
      state.grade = selGrade.value;
      state.speedTotal = 0;
      state.myRankInfo = null;
      state.banLevel = 0;
      state.banUntil = 0;
      state.lastBanAt = 0;
      saveState();
      showView("home");
      renderHome();
      fetchOnlineLeaderboard();
    });

    $("#btn-student-logout").addEventListener("click", () => {
      if (!confirm("Bạn muốn đăng xuất khỏi tài khoản hiện tại?")) return;
      state.user = { name: "", className: "", username: "" };
      state.speedTotal = 0;
      state.myRankInfo = null;
      state.banLevel = 0;
      state.banUntil = 0;
      state.lastBanAt = 0;
      saveState();
      selClass.value = "";
      populateNames("");
      $("#inp-student-pass").value = "";
      $("#student-login-err").style.display = "none";
      renderHome();
      showView("login");
    });

    if (!state.user.name || (state.user.username !== "ADMIN" && !isOfficialStudent(state.user.name, state.user.className))) {
      state.user = { name: "", className: "", username: "" };
      saveState();
      showView("login");
    } else if (state.user.className && rosters[state.user.className]) {
      state.grade = rosters[state.user.className].grade;
      saveState();
      renderHome();
    }
  }

  init();
})();
